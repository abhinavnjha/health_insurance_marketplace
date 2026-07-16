from decimal import Decimal
from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.shortcuts import get_object_or_404

from .models import Policy, Commission
from .serializers import PolicySerializer, CommissionSerializer


class IsOwnerOrAgentOrAdmin(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        user = request.user
        return (
            obj.customer_id == user.id
            or obj.agent_id == user.id
            or user.role == "admin"
            or user.is_staff
        )


class PolicyViewSet(viewsets.ModelViewSet):
    serializer_class = PolicySerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrAgentOrAdmin]

    def get_queryset(self):
        user = self.request.user
        if user.role == "admin" or user.is_staff:
            return Policy.objects.all().select_related("plan", "customer", "agent")
        if user.role == "agent":
            return Policy.objects.filter(agent=user).select_related("plan", "customer") | \
                   Policy.objects.filter(agent__isnull=True).select_related("plan", "customer")
        return Policy.objects.filter(customer=user).select_related("plan", "agent")

    def perform_create(self, serializer):
        plan = serializer.validated_data["plan"]
        serializer.save(customer=self.request.user, premium_paid=plan.premium_yearly)

    @action(detail=True, methods=["post"])
    def assign_agent(self, request, pk=None):
        """Agent picks up a pending lead."""
        policy = get_object_or_404(Policy, pk=pk)
        if request.user.role != "agent":
            return Response({"detail": "Only agents can pick up leads."}, status=403)
        policy.agent = request.user
        policy.status = Policy.Status.APPROVED
        policy.save()
        return Response(PolicySerializer(policy).data)

    @action(detail=True, methods=["post"])
    def activate(self, request, pk=None):
        """Agent/Admin marks policy active -> generates commission (demo payment success)."""
        policy = get_object_or_404(Policy, pk=pk)
        if request.user.role not in ["agent", "admin"] and not request.user.is_staff:
            return Response({"detail": "Not allowed."}, status=403)
        policy.status = Policy.Status.ACTIVE
        policy.save()
        if policy.agent and not hasattr(policy, "commission"):
            rate = policy.agent.commission_rate or Decimal("5.00")
            amount = (policy.premium_paid * rate) / Decimal("100")
            Commission.objects.create(policy=policy, agent=policy.agent, amount=amount)
        return Response(PolicySerializer(policy).data)


class CommissionViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = CommissionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == "admin" or user.is_staff:
            return Commission.objects.all()
        return Commission.objects.filter(agent=user)
