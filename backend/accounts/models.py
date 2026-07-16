from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        CUSTOMER = "customer", "Customer"
        AGENT = "agent", "Agent"
        ADMIN = "admin", "Admin"

    role = models.CharField(max_length=10, choices=Role.choices, default=Role.CUSTOMER)
    phone = models.CharField(max_length=15, blank=True)
    date_of_birth = models.DateField(null=True, blank=True)
    city = models.CharField(max_length=100, blank=True)

    # Agent-specific fields
    agency_name = models.CharField(max_length=150, blank=True)
    commission_rate = models.DecimalField(max_digits=5, decimal_places=2, default=5.00)

    def __str__(self):
        return f"{self.username} ({self.role})"
