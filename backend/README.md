# eBookstore Backend

Multi-module Spring Boot microservices backend for the eBookstore application.

## Architecture

```
                         ┌─────────────────────────────────────────────────┐
                         │               API Gateway  :8080                 │
                         └────────┬────────┬─────────┬────────┬────────────┘
                                  │        │         │        │
              ┌───────────┬───────┘    ┌───┘   ┌────┘  ┌─────┘
              ▼           ▼            ▼        ▼        ▼
        User :8081   Store :8082  Catalog   Order    Payment   Shipping
                                  :8083     :8084    :8085     :8086
```

## Services

| Service         | Port | Responsibility                                              |
|-----------------|------|-------------------------------------------------------------|
| api-gateway     | 8080 | Spring Cloud Gateway — route all traffic                    |
| user-service    | 8081 | Auth (JWT), registration, roles/entitlements                |
| store-service   | 8082 | Create/manage stores, catalogs, store policies              |
| catalog-service | 8083 | Books, categories, brands, search, recommendations          |
| order-service   | 8084 | Cart, order lifecycle, coupons, gift-point redemption       |
| payment-service | 8085 | Payment gateway, refunds, wallet, gift cards                |
| shipping-service| 8086 | Shipping rates, delivery estimation, return shipments       |

## Quick Start

### Prerequisites
- Java 17+
- Maven 3.9+

### Build all modules
```bash
cd backend
mvn clean package -DskipTests
```

### Run a single service (dev)
```bash
cd backend/user-service
mvn spring-boot:run
```

### Run all with Docker Compose
```bash
cd backend
docker-compose up --build
```

## API Endpoints Summary

### User Service (8081)
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login → JWT token |
| GET | `/api/users` | List all users (ADMIN) |
| POST | `/api/users/{id}/roles/{role}` | Assign role (ADMIN) |

### Catalog Service (8083)
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/books` | List books (optional: ?search=, ?categoryId=, ?brandId=) |
| GET | `/api/books/featured` | Featured books |
| GET | `/api/books/recommendations` | Top-rated recommendations |
| POST | `/api/books` | Create book |
| GET | `/api/categories` | All categories |
| GET | `/api/brands` | All brands |

### Order Service (8084)
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/cart/{userId}` | Get user cart |
| POST | `/api/cart/{userId}/items` | Add to cart |
| POST | `/api/orders` | Create order from cart |
| GET | `/api/orders/{id}` | Get order |
| POST | `/api/orders/{id}/cancel` | Cancel order |
| POST | `/api/orders/{id}/return` | Request return |

### Payment Service (8085)
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/payments/process` | Process payment |
| POST | `/api/payments/{id}/refund` | Issue refund |
| GET | `/api/payments/wallet/{userId}` | Get wallet |
| POST | `/api/payments/wallet/{userId}/topup` | Top up wallet |

### Shipping Service (8086)
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/shipments` | Create shipment |
| GET | `/api/shipments/track/{trackingNumber}` | Track package |
| GET | `/api/shipments/rate?carrier=&address=` | Rate estimate |
| POST | `/api/shipments/{id}/return` | Initiate return |

## H2 Console (dev only)
Each service exposes H2 at `http://localhost:{port}/h2-console`  
JDBC URL: `jdbc:h2:mem:<servicename>db`  Username: `sa`  Password: *(blank)*
