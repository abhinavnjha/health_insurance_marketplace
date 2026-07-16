from rest_framework import serializers
from .models import InsuranceCompany


class InsuranceCompanySerializer(serializers.ModelSerializer):
    plans_count = serializers.SerializerMethodField()

    class Meta:
        model = InsuranceCompany
        fields = "__all__"

    def get_plans_count(self, obj):
        return obj.plans.filter(is_active=True).count()
