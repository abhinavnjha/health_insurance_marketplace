from rest_framework.routers import DefaultRouter
from .views import PolicyViewSet, CommissionViewSet

router = DefaultRouter()
router.register("policies", PolicyViewSet, basename="policy")
router.register("commissions", CommissionViewSet, basename="commission")
urlpatterns = router.urls
