from django.db import models


class InsuranceCompany(models.Model):
    name = models.CharField(max_length=150, unique=True)
    logo_url = models.URLField(blank=True)
    description = models.TextField(blank=True)
    established_year = models.PositiveIntegerField(null=True, blank=True)
    claim_settlement_ratio = models.DecimalField(
        max_digits=5, decimal_places=2, help_text="e.g. 98.50 (%)"
    )
    network_hospitals_count = models.PositiveIntegerField(default=0)
    customer_rating = models.DecimalField(max_digits=3, decimal_places=2, default=0)  # out of 5
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name_plural = "Insurance companies"
        ordering = ["-customer_rating"]

    def __str__(self):
        return self.name
