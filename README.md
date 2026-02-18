# Finance Control

A modern and elegant web application designed for complete control of your personal finances. Featuring an intuitive **Glassmorphism** interface, it allows for quick and visual management of incomes and expenses.

![App Preview](https://i.imgur.com/d4RjGYM.png)

## 🚀 Objective
The goal of **Finance Control** is to provide a simple yet robust tool for tracking financial movements, enabling users to visualize their general balance and expense distribution through dynamic charts and smart filters.

## 🛠️ Technology Stack

### Backend
- **Python & Django**: Core framework for business logic.
- **Django REST Framework**: For building a robust API.
- **drf-spectacular**: OpenAPI 3.0 schema generation and Swagger UI.
- **SQLite**: Lightweight and efficient database for development.
- **Docker**: Full environment containerization.

### Frontend
- **React & TypeScript**: Modern, type-safe user interface.
- **Vite**: Ultra-fast build tool.
- **Recharts**: Data visualization via interactive charts.
- **Lucide React**: Minimalist icon set.
- **CSS3 (Custom)**: Premium design focused on mobile responsiveness and glass aesthetics.

## ✨ Key Features
- **Dynamic Dashboard**: Real-time visualization of balance, total incomes, and expenses.
- **Trend Charts**: Monthly history with an intuitive carousel navigation.
- **Movement Management**: Easily create, edit, and delete transactions.
- **Custom Calendar**: Premium date picker design.
- **Advanced Filters**: Filter by categories and date ranges.
- **Responsive Design**: Optimized experience for both desktop and mobile devices.

## 📦 Running the Project

The application is fully dockerized, allowing you to launch the entire ecosystem with a single command.

1.  Ensure you have **Docker** and **Docker Compose** installed.
2.  Clone the repository and navigate to the root folder.
3.  Run the following command:
    ```bash
    docker-compose up --build
    ```

### Access Points:
- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:8000/api/](http://localhost:8000/api/)
- **Swagger Documentation**: [http://localhost:8000/api/schema/swagger-ui/](http://localhost:8000/api/schema/swagger-ui/)

## 🧪 Unit Testing
To ensure the integrity of the financial logic, the backend includes a test suite. You can run them using:

```bash
docker-compose exec backend python manage.py test
```

---
Designed with ❤️ for exceptional financial control.
