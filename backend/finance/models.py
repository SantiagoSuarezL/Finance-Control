from django.db import models
from django.core.validators import MinValueValidator
from decimal import Decimal

class Category(models.Model):
  name = models.CharField(max_length=100, unique=True)

  def __str__(self):
    return self.name

  class Meta:
    verbose_name_plural = "Categories"

class Movement(models.Model):
  TYPE_CHOICES = [
    ('Ingreso', 'Ingreso'),
    ('Gasto', 'Gasto'),
  ]

  amount = models.DecimalField(
    max_digits=12, 
    decimal_places=2, 
    validators=[MinValueValidator(Decimal('0.01'))]
  )
  type = models.CharField(max_length=7, choices=TYPE_CHOICES)
  date = models.DateField()
  description = models.TextField(blank=True)
  category = models.ForeignKey(
    Category, 
    on_delete=models.PROTECT, 
    related_name='movements'
  )

  def __str__(self):
    return f"{self.type} - {self.amount} ({self.date})"


