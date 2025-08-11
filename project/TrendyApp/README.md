# TrendyApp - Full Stack Fashion Web Application

A complete full-stack fashion web application built with React frontend and Java Spring Boot backend.

## Project Structure

```
TrendyApp/
├── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context for state management
│   │   └── App.jsx        # Main app component
│   └── package.json
└── backend/           # Java Spring Boot backend
    ├── src/main/java/com/trendyapp/
    │   ├── controller/    # REST controllers
    │   ├── service/       # Business logic
    │   ├── repository/    # Data access layer
    │   ├── model/         # Entity models
    │   ├── dto/           # Data transfer objects
    │   ├── config/        # Configuration classes
    │   └── security/      # Security configuration
    └── pom.xml
```

## Features

### Frontend (React)
- **Routing**: React Router DOM with protected routes
- **Authentication**: JWT-based authentication with context API
- **Pages**: Home, Login, Register, User Dashboard, Admin Dashboard
- **Components**: Navbar, Protected Routes, User Management, Product Management
- **Responsive Design**: Mobile-friendly CSS with modern styling

### Backend (Java Spring Boot)
- **Authentication**: JWT with Spring Security
- **Authorization**: Role-based access control (USER/ADMIN)
- **Password Security**: BCrypt password hashing
- **REST API**: Complete CRUD operations for users and products
- **Database**: MySQL with Spring Data JPA
- **CORS**: Configured for frontend integration

### Database Schema
```sql
-- Users table
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(120) NOT NULL,
    role ENUM('USER', 'ADMIN') DEFAULT 'USER'
);

-- Products table
CREATE TABLE products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image_url VARCHAR(500)
);
```

## Setup Instructions

### Prerequisites
- Java 21
- Node.js 18+
- MySQL 8.0+
- Maven 3.6+

### Backend Setup

1. **Database Setup**
   ```sql
   CREATE DATABASE trendyapp_db;
   CREATE USER 'trendyapp'@'localhost' IDENTIFIED BY 'password';
   GRANT ALL PRIVILEGES ON trendyapp_db.* TO 'trendyapp'@'localhost';
   ```

2. **Configure Database**
   Update `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/trendyapp_db
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

3. **Run Backend**
   ```bash
   cd TrendyApp/backend
   mvn clean install
   mvn spring-boot:run
   ```
   Backend will run on `http://localhost:8080`

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd TrendyApp/frontend
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/signin` - Login user

### Users (Admin only)
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Products
- `GET /api/products` - Get all products (public)
- `GET /api/products/{id}` - Get product by ID (public)
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/{id}` - Update product (admin only)
- `DELETE /api/products/{id}` - Delete product (admin only)

## User Roles

### USER Role
- View products on home page
- Access user dashboard
- Update own profile

### ADMIN Role
- All USER permissions
- Access admin dashboard
- Manage all users (view, edit, delete)
- Manage products (create, view, edit, delete)

## Default Admin Account

To create an admin account, you can either:

1. Register normally and manually update the role in the database:
   ```sql
   UPDATE users SET role = 'ADMIN' WHERE email = 'admin@example.com';
   ```

2. Or create a data initialization script in Spring Boot.

## Technologies Used

### Frontend
- React 18
- React Router DOM
- Axios for HTTP requests
- CSS3 with modern styling
- Responsive design

### Backend
- Java 21
- Spring Boot 3.2
- Spring Security
- Spring Data JPA
- JWT (JSON Web Tokens)
- BCrypt password hashing
- MySQL database
- Maven build tool

## Security Features

- JWT-based authentication
- Password hashing with BCrypt
- Role-based authorization
- CORS configuration
- Protected routes on frontend
- Secure API endpoints

## Development Notes

- Frontend runs on port 5173
- Backend runs on port 8080
- Database connection configured for MySQL
- CORS enabled for frontend-backend communication
- JWT tokens stored in localStorage
- Responsive design for mobile and desktop

## Production Deployment

For production deployment:

1. Build the frontend: `npm run build`
2. Package the backend: `mvn clean package`
3. Configure production database settings
4. Set up proper CORS origins
5. Use environment variables for sensitive configuration
6. Consider using HTTPS in production

This application provides a solid foundation for a fashion e-commerce platform with user management, product catalog, and role-based access control.