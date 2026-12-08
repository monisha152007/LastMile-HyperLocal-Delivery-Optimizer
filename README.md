# LastMile – HyperLocal Delivery Optimizer

## Overview

LastMile is a full-stack hyper-local delivery management platform designed to streamline delivery operations between merchants, dispatch managers, field couriers, and platform administrators.

The system provides role-based access, delivery task management, courier assignment, delivery status tracking, merchant order management, user administration, and operational dashboards through a centralized web application.

## User Roles

### Platform Administrator
- Manage system users
- View user information
- Revoke and restore user accounts
- Delete users
- Monitor system task history
- Access administrative dashboards

### Dispatch Manager
- View delivery tasks
- Monitor delivery operations
- Assign couriers to delivery tasks
- Reassign couriers when required
- Track delivery progress
- View operational statistics

### Merchant Partner
- Manage merchant delivery orders
- Create new delivery requests
- View all delivery orders
- Edit delivery details
- Delete delivery orders
- Track courier assignment and delivery status

### Field Courier
- View assigned delivery missions
- Pick up assigned parcels
- Update delivery status
- Complete deliveries
- Monitor current delivery tasks

## Key Features

- JWT-based authentication
- Role-based access control
- Separate dashboards for different user roles
- Delivery task creation and management
- Courier assignment and reassignment
- Delivery status tracking
- Merchant order management
- Parcel editing and deletion
- User management for administrators
- Account revoke and restore functionality
- System task history and audit view
- Loading, error, and empty states
- Responsive web interface
- Centralized API communication
- Protected routes based on authentication and user roles

## Technology Stack

### Frontend

- React
- React Router
- Redux Toolkit
- Axios
- JavaScript
- HTML5
- CSS3

### Backend

- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- JWT Authentication
- Maven

### Database

- Relational Database
- JPA / Hibernate

## Project Structure

```text
LastMile/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/
│   │   │   ├── courier/
│   │   │   ├── layout/
│   │   │   ├── manager/
│   │   │   ├── merchant/
│   │   │   └── common/
│   │   ├── services/
│   │   ├── store/
│   │   ├── hooks/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── pom.xml
│
└── README.md
```

## Delivery Workflow

```text
Merchant
   |
   | Create Delivery
   v
OPEN
   |
   | Manager assigns courier
   v
PENDING
   |
   | Courier picks up
   v
PICKED_UP
   |
   | Courier completes delivery
   v
COMPLETED
```

## Authentication and Security

The application uses JWT-based authentication to secure communication between the frontend and backend.

After successful login:

1. The user receives a JWT token.
2. The token is stored on the client side.
3. Axios automatically attaches the token to authenticated API requests.
4. Spring Security validates the token.
5. Role-based authorization determines which resources and operations the user can access.

The main roles supported by the application are:

```text
PLATFORM_ADMIN
DISPATCH_MANAGER
MERCHANT_PARTNER
FIELD_COURIER
```

## Main API Modules

| Module | Endpoint | Purpose |
|---|---|---|
| Authentication | `/api/auth` | Login and registration |
| Tasks | `/api/tasks` | Delivery task creation, assignment and status management |
| Merchants | `/api/merchants` | Merchant stores and delivery orders |
| Couriers | `/api/couriers` | Courier delivery missions |
| Administration | `/api/admin` | User management and system task history |
| Analytics | `/api/analytics` | Delivery efficiency and analytics |

## Important Delivery Statuses

```text
OPEN
PENDING
PICKED_UP
COMPLETED
CANCELLED
```

### Status Flow

- `OPEN` – Delivery request has been created.
- `PENDING` – A courier has been assigned.
- `PICKED_UP` – Courier has picked up the parcel.
- `COMPLETED` – Delivery has been completed.
- `CANCELLED` – Delivery has been cancelled.

## Running the Project Locally

### Clone the Repository

```bash
git clone https://github.com/monisha152007/LastMile-HyperLocal-Delivery-Optimizer.git
cd LastMile-HyperLocal-Delivery-Optimizer
```

### Run the Backend

```bash
cd backend
mvn spring-boot:run
```

The backend runs on:

```text
http://localhost:8081
```

### Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

The frontend runs on:

```text
http://localhost:3000
```

## Frontend Architecture

The frontend is organized into reusable components and services.

```text
React Application
       |
       ├── Authentication
       |
       ├── Role-Based Routing
       |
       ├── Redux Store
       |
       ├── Reusable Components
       |
       └── API Services
                |
                v
          Spring Boot API
```

Redux Toolkit is used to manage application-wide state, particularly authentication and task-related state.

Axios is used as the centralized HTTP client for communication between the React frontend and Spring Boot backend.

## Backend Architecture

The backend follows a layered architecture:

```text
Controller
    |
    v
Service
    |
    v
Repository
    |
    v
Database
```

### Controller Layer

Handles HTTP requests and API endpoints.

### Service Layer

Contains application and business logic.

### Repository Layer

Handles database operations using Spring Data JPA.

### Security Layer

Handles JWT authentication and role-based authorization using Spring Security.

## Role-Based Navigation

Users are redirected to the appropriate dashboard based on their role.

```text
PLATFORM_ADMIN
      |
      v
Admin Dashboard

DISPATCH_MANAGER
      |
      v
Manager Dashboard

MERCHANT_PARTNER
      |
      v
Merchant Dashboard

FIELD_COURIER
      |
      v
Courier Dashboard
```

## Future Enhancements

Potential future improvements include:

- Real-time traffic-based route optimization
- GPS-based courier tracking
- Intelligent delivery time estimation
- Automated courier allocation
- Advanced delivery analytics
- Real-time notifications
- Predictive delivery delay detection
- Mobile application for field couriers
- AI-based delivery optimization

## Author

**Monisha S D**

B.Tech Artificial Intelligence & Data Science

## Repository

GitHub:

https://github.com/monisha152007/LastMile-HyperLocal-Delivery-Optimizer

## License

This project was developed as an academic and project implementation.
