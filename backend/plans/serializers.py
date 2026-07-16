from rest_framework import serializers
from .models import InsurancePlan, PlanBenefit
from companies.serializers import InsuranceCompanySerializer


class PlanBenefitSerializer(serializers.ModelSerializer):
    class Meta:
        model = PlanBenefit
        fields = ["id", "title", "included"]


class InsurancePlanListSerializer(serializers.ModelSerializer):
    company_name = serializers.CharField(source="company.name", read_only=True)
    company_logo = serializers.CharField(source="company.logo_url", read_only=True)
    company_rating = serializers.DecimalField(source="company.customer_rating", max_digits=3, decimal_places=2, read_only=True)

    class Meta:
        model = InsurancePlan
        fields = [
            "id", "name", "plan_type", "company", "company_name", "company_logo",
            "company_rating", "sum_insured", "premium_yearly", "room_rent_limit",
            "co_pay_percent", "cashless_hospitals", "no_claim_bonus", "maternity_cover",
        ]


class InsurancePlanDetailSerializer(serializers.ModelSerializer):
    company = InsuranceCompanySerializer(read_only=True)
    benefits = PlanBenefitSerializer(many=True, read_only=True)

    class Meta:
        model = InsurancePlan
        fields = "__all__"
