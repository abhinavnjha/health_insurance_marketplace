from rest_framework.routers import DefaultRouter
from .views import InsuranceCompanyViewSet

router = DefaultRouter()
router.register("", InsuranceCompanyViewSet, basename="company")
urlpatterns = router.urls
