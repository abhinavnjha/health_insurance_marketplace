from rest_framework import serializers
from .models import Policy, Commission
from plans.serializers import InsurancePlanListSerializer


class PolicySerializer(serializers.ModelSerializer):
    plan_detail = InsurancePlanListSerializer(source="plan", read_only=True)
    customer_name = serializers.CharField(source="customer.username", read_only=True)
    agent_name = serializers.CharField(source="agent.username", read_only=True, default=None)

    class Meta:
        model = Policy
        fields = [
            "id", "customer", "customer_name", "plan", "plan_detail", "agent", "agent_name",
            "status", "premium_paid", "policy_number", "applied_at", "start_date",
        ]
        read_only_fields = ["customer", "status", "policy_number", "applied_at", "premium_paid"]


class CommissionSerializer(serializers.ModelSerializer):
    policy_number = serializers.CharField(source="policy.policy_number", read_only=True)
    customer_name = serializers.CharField(source="policy.customer.username", read_only=True)
    plan_name = serializers.CharField(source="policy.plan.name", read_only=True)

    class Meta:
        model = Commission
        fields = ["id", "policy", "policy_number", "customer_name", "plan_name", "amount", "paid", "created_at"]
