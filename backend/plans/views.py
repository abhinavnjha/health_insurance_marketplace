from rest_framework import viewsets, permissions
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters
from .models import InsurancePlan
from .serializers import InsurancePlanListSerializer, InsurancePlanDetailSerializer


class InsurancePlanViewSet(viewsets.ModelViewSet):
    queryset = InsurancePlan.objects.filter(is_active=True).select_related("company")
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter, filters.SearchFilter]
    filterset_fields = {
        "plan_type": ["exact"],
        "company": ["exact"],
        "premium_yearly": ["gte", "lte"],
        "sum_insured": ["gte", "lte"],
    }
    ordering_fields = ["premium_yearly", "sum_insured", "cashless_hospitals"]
    search_fields = ["name", "company__name"]

    def get_serializer_class(self):
        if self.action == "retrieve":
            return InsurancePlanDetailSerializer
        return InsurancePlanListSerializer

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]
