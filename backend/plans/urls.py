from rest_framework.routers import DefaultRouter
from .views import InsurancePlanViewSet

router = DefaultRouter()
router.register("", InsurancePlanViewSet, basename="plan")
urlpatterns = router.urls
