from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from .models import Category, Movement
from decimal import Decimal

class FinanceTests(APITestCase):
    def setUp(self):
        self.cat_salary = Category.objects.create(name='Sueldo')
        self.cat_food = Category.objects.create(name='Comida')

        Movement.objects.create(
            amount=Decimal('5000.00'),
            type='Ingreso',
            date='2026-02-01',
            category=self.cat_salary,
            description='Salario Febrero'
        )
        Movement.objects.create(
            amount=Decimal('50.00'),
            type='Gasto',
            date='2026-02-05',
            category=self.cat_food,
            description='Almuerzo'
        )

    def test_get_balance(self):
        url = reverse('balance')
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(Decimal(str(response.data['total_incomes'])), Decimal('5000.00'))
        self.assertEqual(Decimal(str(response.data['total_expenses'])), Decimal('50.00'))
        self.assertEqual(Decimal(str(response.data['current_balance'])), Decimal('4950.00'))

    def test_create_movement(self):
        url = reverse('movement-list')
        data = {
            'amount': '100.00',
            'type': 'Gasto',
            'date': '2026-02-10',
            'category': self.cat_food.id,
            'description': 'Cena'
        }
        response = self.client.post(url, data, format='json')
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Movement.objects.count(), 3)
        self.assertEqual(Movement.objects.last().description, 'Cena')

    def test_filter_movements_by_date(self):
        url = reverse('movement-list')
        
        response = self.client.get(url, {'min_date': '2026-03-01'})
        self.assertEqual(len(response.data), 0)

        response = self.client.get(url, {'min_date': '2026-01-01', 'max_date': '2026-02-28'})
        self.assertEqual(len(response.data), 2)

    def test_delete_movement(self):
        movement = Movement.objects.first()
        url = reverse('movement-detail', kwargs={'pk': movement.id})
        
        response = self.client.delete(url)
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertEqual(Movement.objects.count(), 1)

    def test_invalid_amount(self):
        url = reverse('movement-list')
        data = {
            'amount': '0.00',
            'type': 'Ingreso',
            'date': '2026-02-10',
            'category': self.cat_salary.id
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
