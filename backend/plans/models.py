from django.db import models
from companies.models import InsuranceCompany


class InsurancePlan(models.Model):
    class PlanType(models.TextChoices):
        INDIVIDUAL = "individual", "Individual"
        FAMILY = "family", "Family Floater"
        SENIOR = "senior", "Senior Citizen"
        CRITICAL = "critical", "Critical Illness"

    company = models.ForeignKey(InsuranceCompany, on_delete=models.CASCADE, related_name="plans")
    name = models.CharField(max_length=150)
    plan_type = models.CharField(max_length=20, choices=PlanType.choices, default=PlanType.INDIVIDUAL)
    description = models.TextField(blank=True)

    sum_insured = models.DecimalField(max_digits=12, decimal_places=2, help_text="Coverage amount in Rs.")
    premium_yearly = models.DecimalField(max_digits=10, decimal_places=2)

    room_rent_limit = models.CharField(max_length=100, blank=True, help_text="e.g. 'No limit' or '1% of sum insured'")
    pre_existing_disease_wait_months = models.PositiveIntegerField(default=36)
    co_pay_percent = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    free_health_checkup = models.BooleanField(default=False)
    cashless_hospitals = models.PositiveIntegerField(default=0)
    no_claim_bonus = models.BooleanField(default=False)
    maternity_cover = models.BooleanField(default=False)
    ambulance_cover = models.BooleanField(default=True)
    tax_benefit_section = models.CharField(max_length=50, default="80D")

    min_entry_age = models.PositiveIntegerField(default=18)
    max_entry_age = models.PositiveIntegerField(default=65)

    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["premium_yearly"]

    def __str__(self):
        return f"{self.company.name} - {self.name}"


class PlanBenefit(models.Model):
    """Extra freeform benefit/feature bullet points shown in comparison & detail views."""
    plan = models.ForeignKey(InsurancePlan, on_delete=models.CASCADE, related_name="benefits")
    title = models.CharField(max_length=200)
    included = models.BooleanField(default=True)

    def __str__(self):
        return self.title
