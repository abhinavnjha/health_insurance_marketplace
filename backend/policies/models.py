from django.db import models
from django.conf import settings
from plans.models import InsurancePlan


class Policy(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        APPROVED = "approved", "Approved"
        ACTIVE = "active", "Active"
        REJECTED = "rejected", "Rejected"
        CANCELLED = "cancelled", "Cancelled"

    customer = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="policies"
    )
    plan = models.ForeignKey(InsurancePlan, on_delete=models.CASCADE, related_name="policies")
    agent = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True,
        related_name="handled_policies", limit_choices_to={"role": "agent"},
    )
    status = models.CharField(max_length=15, choices=Status.choices, default=Status.PENDING)
    premium_paid = models.DecimalField(max_digits=10, decimal_places=2)
    policy_number = models.CharField(max_length=30, blank=True, unique=False)
    applied_at = models.DateTimeField(auto_now_add=True)
    start_date = models.DateField(null=True, blank=True)

    def save(self, *args, **kwargs):
        if not self.policy_number and self.status == self.Status.ACTIVE:
            import uuid
            self.policy_number = f"POL-{uuid.uuid4().hex[:10].upper()}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.customer.username} - {self.plan.name} ({self.status})"


class Commission(models.Model):
    policy = models.OneToOneField(Policy, on_delete=models.CASCADE, related_name="commission")
    agent = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="commissions")
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    paid = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Commission Rs.{self.amount} for {self.agent.username}"
