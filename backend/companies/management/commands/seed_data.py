from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from companies.models import InsuranceCompany
from plans.models import InsurancePlan, PlanBenefit

User = get_user_model()


class Command(BaseCommand):
    help = "Seed the database with demo insurance companies, plans and users"

    def handle(self, *args, **options):
        # ---- Superuser / demo admin ----
        if not User.objects.filter(username="admin").exists():
            User.objects.create_superuser(
                username="admin", email="admin@example.com", password="admin123", role="admin"
            )
            self.stdout.write(self.style.SUCCESS("Created admin (admin / admin123)"))

        # ---- Demo agent ----
        if not User.objects.filter(username="agent1").exists():
            User.objects.create_user(
                username="agent1", email="agent1@example.com", password="agent123",
                role="agent", agency_name="Sharma Insurance Agency", commission_rate=7.5,
            )
            self.stdout.write(self.style.SUCCESS("Created agent (agent1 / agent123)"))

        # ---- Demo customer ----
        if not User.objects.filter(username="customer1").exists():
            User.objects.create_user(
                username="customer1", email="customer1@example.com", password="customer123",
                role="customer", city="Jaipur",
            )
            self.stdout.write(self.style.SUCCESS("Created customer (customer1 / customer123)"))

        companies_data = [
            dict(name="HDFC ERGO Health", claim_settlement_ratio=98.2, network_hospitals_count=13000,
                 customer_rating=4.5, established_year=2007,
                 description="One of India's leading health insurers with wide hospital network."),
            dict(name="Star Health Insurance", claim_settlement_ratio=99.1, network_hospitals_count=14000,
                 customer_rating=4.6, established_year=2006,
                 description="India's first standalone health insurance company."),
            dict(name="ICICI Lombard", claim_settlement_ratio=97.8, network_hospitals_count=11000,
                 customer_rating=4.3, established_year=2001,
                 description="Trusted general insurer with strong digital claim process."),
            dict(name="Niva Bupa (Max Bupa)", claim_settlement_ratio=98.9, network_hospitals_count=10500,
                 customer_rating=4.4, established_year=2008,
                 description="Health-focused insurer known for wellness benefits."),
            dict(name="Care Health Insurance", claim_settlement_ratio=96.5, network_hospitals_count=9200,
                 customer_rating=4.1, established_year=2012,
                 description="Affordable plans with strong critical illness coverage."),
        ]

        companies = {}
        for c in companies_data:
            obj, _ = InsuranceCompany.objects.get_or_create(name=c["name"], defaults=c)
            companies[c["name"]] = obj
        self.stdout.write(self.style.SUCCESS(f"Companies ready: {len(companies)}"))

        plans_data = [
            dict(company="HDFC ERGO Health", name="Optima Secure", plan_type="individual",
                 sum_insured=500000, premium_yearly=9899, room_rent_limit="No limit",
                 pre_existing_disease_wait_months=24, co_pay_percent=0, free_health_checkup=True,
                 cashless_hospitals=13000, no_claim_bonus=True, maternity_cover=False),
            dict(company="HDFC ERGO Health", name="Optima Secure Family Floater", plan_type="family",
                 sum_insured=1000000, premium_yearly=15999, room_rent_limit="No limit",
                 pre_existing_disease_wait_months=24, co_pay_percent=0, free_health_checkup=True,
                 cashless_hospitals=13000, no_claim_bonus=True, maternity_cover=True),
            dict(company="Star Health Insurance", name="Star Comprehensive", plan_type="individual",
                 sum_insured=500000, premium_yearly=8999, room_rent_limit="No limit",
                 pre_existing_disease_wait_months=36, co_pay_percent=0, free_health_checkup=True,
                 cashless_hospitals=14000, no_claim_bonus=True, maternity_cover=False),
            dict(company="Star Health Insurance", name="Star Family Health Optima", plan_type="family",
                 sum_insured=1000000, premium_yearly=14499, room_rent_limit="1% of sum insured",
                 pre_existing_disease_wait_months=36, co_pay_percent=0, free_health_checkup=True,
                 cashless_hospitals=14000, no_claim_bonus=True, maternity_cover=True),
            dict(company="ICICI Lombard", name="Complete Health Insurance", plan_type="individual",
                 sum_insured=500000, premium_yearly=9499, room_rent_limit="2% of sum insured",
                 pre_existing_disease_wait_months=24, co_pay_percent=10, free_health_checkup=True,
                 cashless_hospitals=11000, no_claim_bonus=True, maternity_cover=False),
            dict(company="Niva Bupa (Max Bupa)", name="ReAssure 2.0", plan_type="individual",
                 sum_insured=500000, premium_yearly=10299, room_rent_limit="No limit",
                 pre_existing_disease_wait_months=24, co_pay_percent=0, free_health_checkup=True,
                 cashless_hospitals=10500, no_claim_bonus=True, maternity_cover=False),
            dict(company="Niva Bupa (Max Bupa)", name="Senior First", plan_type="senior",
                 sum_insured=500000, premium_yearly=18999, room_rent_limit="1% of sum insured",
                 pre_existing_disease_wait_months=12, co_pay_percent=20, free_health_checkup=True,
                 cashless_hospitals=10500, no_claim_bonus=False, maternity_cover=False,
                 min_entry_age=61, max_entry_age=80),
            dict(company="Care Health Insurance", name="Care Advantage", plan_type="individual",
                 sum_insured=500000, premium_yearly=7999, room_rent_limit="No limit",
                 pre_existing_disease_wait_months=48, co_pay_percent=0, free_health_checkup=False,
                 cashless_hospitals=9200, no_claim_bonus=True, maternity_cover=False),
            dict(company="Care Health Insurance", name="Care Critical Illness Cover", plan_type="critical",
                 sum_insured=1000000, premium_yearly=6499, room_rent_limit="N/A",
                 pre_existing_disease_wait_months=90, co_pay_percent=0, free_health_checkup=False,
                 cashless_hospitals=9200, no_claim_bonus=False, maternity_cover=False),
        ]

        created = 0
        for p in plans_data:
            company = companies[p.pop("company")]
            plan, was_created = InsurancePlan.objects.get_or_create(
                company=company, name=p["name"], defaults=p
            )
            if was_created:
                created += 1
                benefits = [
                    "Cashless treatment at network hospitals",
                    "Pre & post hospitalization cover",
                    "No claim bonus on renewal" if plan.no_claim_bonus else None,
                    "Free annual health checkup" if plan.free_health_checkup else None,
                    "Maternity benefit included" if plan.maternity_cover else None,
                    "Tax benefit under Section 80D",
                ]
                for b in filter(None, benefits):
                    PlanBenefit.objects.create(plan=plan, title=b, included=True)

        self.stdout.write(self.style.SUCCESS(f"Plans created: {created}"))
        self.stdout.write(self.style.SUCCESS("Seeding complete!"))
