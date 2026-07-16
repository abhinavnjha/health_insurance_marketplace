from django.contrib import admin
from .models import InsurancePlan, PlanBenefit


class PlanBenefitInline(admin.TabularInline):
    model = PlanBenefit
    extra = 1


@admin.register(InsurancePlan)
class InsurancePlanAdmin(admin.ModelAdmin):
    list_display = ["name", "company", "plan_type", "sum_insured", "premium_yearly", "is_active"]
    list_filter = ["plan_type", "company", "is_active"]
    search_fields = ["name", "company__name"]
    inlines = [PlanBenefitInline]
