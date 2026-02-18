from rest_framework import serializers
from .models import Category, Movement

class CategorySerializer(serializers.ModelSerializer):
  class Meta:
    model = Category
    fields = '__all__'

class MovementSerializer(serializers.ModelSerializer):
  category_name = serializers.CharField(source='category.name', read_only=True)

  class Meta:
    model = Movement
    fields = [
      'id', 'amount', 'type', 'date', 
      'description', 'category', 'category_name'
    ]

  def validate_amount(self, value):
    if value <= 0:
      raise serializers.ValidationError("El monto debe ser mayor a 0.")
    return value

