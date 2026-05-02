# Advanced To-Do Application

A full-stack, modern To-Do application built with React (frontend) and Spring Boot (backend), featuring advanced functionality, performance optimizations, and modern UI/UX.

## 🚀 Features

### Core Features
- ✅ User authentication (signup/login/logout)
- ✅ Create, update, delete tasks
- ✅ Mark tasks as completed/incomplete
- ✅ Task priority levels (Low, Medium, High)
- ✅ Due dates with reminders
- ✅ Task categories/tags
- ✅ Search and filter tasks
- ✅ Drag-and-drop task reordering

### Advanced Features
- 🔄 Real-time updates (WebSocket)
- 🔔 Notifications/reminders system
- 📊 Dashboard with analytics
- 📱 PWA with offline support
- 👥 Role-based access control
- 📝 Activity history tracking

### Performance & UX
- ⚡ Optimized API calls and caching
- 🎨 Modern UI with Tailwind CSS
- 🌙 Dark mode support
- 📱 Responsive design
- ⚡ Lazy loading and code splitting
- 🎭 Smooth animations with Framer Motion

## 🏗️ Architecture

### Frontend (React)
- **Framework**: React 18 with functional components and hooks
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Build Tool**: Vite

### Backend (Spring Boot)
- **Framework**: Spring Boot 3.x
- **Database**: MySQL with JPA/Hibernate
- **Authentication**: JWT
- **Architecture**: Layered (Controller → Service → Repository)
- **Documentation**: Swagger/OpenAPI

## 📁 Project Structure

```
todo-app/
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API services
│   │   ├── store/          # Redux store
│   │   ├── utils/          # Utility functions
│   │   └── styles/         # Global styles
│   ├── public/
│   └── package.json
├── backend/                 # Spring Boot application
│   ├── src/main/java/
│   │   └── com/todoapp/
│   │       ├── controller/ # REST controllers
│   │       ├── service/    # Business logic
│   │       ├── repository/ # Data access
│   │       ├── model/      # Entity models
│   │       ├── dto/        # Data transfer objects
│   │       ├── config/     # Configuration
│   │       └── exception/  # Exception handling
│   └── pom.xml
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Java 17+
- MySQL 8.0+
- Maven 3.6+

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Configure database in `application.yml`:
   ```yaml
   spring:
     datasource:
       url: jdbc:mysql://localhost:3306/todoapp
       username: your_username
       password: your_password
   ```

3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```env
   VITE_API_BASE_URL=http://localhost:8080/api
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

## 🔧 Environment Variables

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_NAME=Advanced Todo App
```

### Backend (application.yml)
```yaml
app:
  jwt:
    secret: your-jwt-secret-key
    expiration: 86400000
```

## 📚 API Documentation

Once the backend is running, visit:
- Swagger UI: http://localhost:8080/swagger-ui.html
- API Docs: http://localhost:8080/v3/api-docs

## 🚀 Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Backend (Render/AWS)
1. Create a new web service
2. Connect your repository
3. Set environment variables
4. Deploy

## 🧪 Testing

### Frontend
```bash
cd frontend
npm run test
```

### Backend
```bash
cd backend
mvn test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.