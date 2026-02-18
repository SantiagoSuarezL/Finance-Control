from django.contrib import admin
from .models import Category, Movement

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
  list_display = ('id', 'name')
  search_fields = ('name',)

@admin.register(Movement)
class MovementAdmin(admin.ModelAdmin):
  list_display = ('id', 'amount', 'type', 'date', 'category')
  list_filter = ('type', 'date', 'category')
  search_fields = ('description',)
