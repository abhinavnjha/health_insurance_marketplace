from django.contrib import admin
from .models import InsuranceCompany


@admin.register(InsuranceCompany)
class InsuranceCompanyAdmin(admin.ModelAdmin):
    list_display = ["name", "claim_settlement_ratio", "network_hospitals_count", "customer_rating", "is_active"]
    list_filter = ["is_active"]
    search_fields = ["name"]
