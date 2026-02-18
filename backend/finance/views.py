from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Sum
from django_filters.rest_framework import DjangoFilterBackend
import django_filters

from .models import Category, Movement
from .serializers import CategorySerializer, MovementSerializer

class CategoryViewSet(viewsets.ModelViewSet):
  queryset = Category.objects.all()
  serializer_class = CategorySerializer

class MovementFilter(django_filters.FilterSet):
  min_date = django_filters.DateFilter(field_name="date", lookup_expr='gte')
  max_date = django_filters.DateFilter(field_name="date", lookup_expr='lte')

  class Meta:
    model = Movement
    fields = ['category', 'date']

class MovementViewSet(viewsets.ModelViewSet):
  queryset = Movement.objects.all().select_related('category')
  serializer_class = MovementSerializer
  filter_backends = [DjangoFilterBackend]
  filterset_class = MovementFilter

class BalanceView(APIView):
  def get(self, request):
    total_incomes = Movement.objects.filter(type='Ingreso').aggregate(Sum('amount'))['amount__sum'] or 0
    total_expenses = Movement.objects.filter(type='Gasto').aggregate(Sum('amount'))['amount__sum'] or 0
    
    current_balance = total_incomes - total_expenses
    
    return Response({
      'total_incomes': total_incomes,
      'total_expenses': total_expenses,
      'current_balance': current_balance
    })

