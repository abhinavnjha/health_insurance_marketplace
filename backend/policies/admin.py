from django.contrib import admin
from .models import Policy, Commission


@admin.register(Policy)
class PolicyAdmin(admin.ModelAdmin):
    list_display = ["policy_number", "customer", "plan", "agent", "status", "premium_paid", "applied_at"]
    list_filter = ["status"]
    search_fields = ["policy_number", "customer__username", "plan__name"]


@admin.register(Commission)
class CommissionAdmin(admin.ModelAdmin):
    list_display = ["agent", "policy", "amount", "paid", "created_at"]
    list_filter = ["paid"]
    actions = ["mark_as_paid", "mark_as_unpaid"]

    @admin.action(description="Mark selected commissions as PAID")
    def mark_as_paid(self, request, queryset):
        updated = queryset.update(paid=True)
        self.message_user(request, f"{updated} commission(s) marked as paid.")

    @admin.action(description="Mark selected commissions as UNPAID")
    def mark_as_unpaid(self, request, queryset):
        updated = queryset.update(paid=False)
        self.message_user(request, f"{updated} commission(s) marked as unpaid.")
