from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CategoryViewSet, MovementViewSet, BalanceView
from drf_spectacular.views import SpectacularAPIView, SpectacularRedocView, SpectacularSwaggerView

router = DefaultRouter()
router.register(r'categories', CategoryViewSet)
router.register(r'movements', MovementViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('balance/', BalanceView.as_view(), name='balance'),
    path('schema/', SpectacularAPIView.as_view(), name='schema'),
    path('schema/swagger-ui/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    path('schema/redoc/', SpectacularRedocView.as_view(url_name='schema'), name='redoc'),
]
