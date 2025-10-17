## E-commerce API (NestJS + MongoDB)

A simple, scalable e-commerce backend with JWT auth (roles: customer/admin), product CRUD with pagination/filtering, shopping cart, and orders with stock deduction.

### Setup

1) Environment

```
MONGODB_URI=mongodb+srv://...
JWT_SECRET=supersecret_jwt
JWT_EXPIRES_IN=1d
PORT=8080
```

2) Install & Run

```
npm install
npm run start:dev
```

Swagger UI available at `http://localhost:8080/api`.

Promote a user to admin by updating the `users` collection: `{ role: "admin" }`.

### API Endpoints (examples)

- Auth
  - Register
    - Request: POST `/auth/register`
    - Body:
      ```json
      { "email": "user@example.com", "password": "secret123" }
      ```
    - Response:
      ```json
      { "accessToken": "<jwt>" }
      ```
  - Login
    - Request: POST `/auth/login`
    - Body:
      ```json
      { "email": "user@example.com", "password": "secret123" }
      ```
    - Response: same as Register

- Products
  - List (public) GET `/products?categoryId=cat1&minPrice=0&maxPrice=100&page=1&limit=10`
    - Response: `{ items: Product[], total, page, limit }`
  - Get (public) GET `/products/:id`
  - Create (admin) POST `/products` with bearer token
    - Body:
      ```json
      { "name":"T-Shirt","price":19.99,"stockQuantity":50,"categoryId":"apparel","description":"Soft cotton" }
      ```
  - Update (admin) PATCH `/products/:id`
  - Delete (admin) DELETE `/products/:id`

- Cart (auth)
  - Get cart GET `/cart`
  - Add item POST `/cart/items/:productId`
    - Body: `{ "quantity": 2 }`
  - Remove item DELETE `/cart/items/:productId`
  - Clear DELETE `/cart/clear`
  - Totals GET `/cart/totals` → `{ items, subtotal, total }`

- Orders (auth)
  - Place order POST `/orders`
  - My orders GET `/orders/me`
  - All orders (admin) GET `/orders`

### Architecture Decisions

- NestJS modular structure per domain: `auth`, `users`, `products`, `cart`, `orders`
- Mongoose schemas per module; repository logic inside services for simplicity
- JWT auth with Passport; role-based guard for admin endpoints
- Global validation pipe with whitelist and forbidden extra fields
- Swagger for API documentation and quick testing

### Assumptions & Trade-offs

- Categories are strings (`categoryId`) to keep scope small; could be a collection
- Totals exclude taxes/shipping; extendable in `cart.service.ts`
- Stock deduction is simple and not transactional across services; acceptable for demo scope
- No background jobs or distributed locks; single app instance assumption

### Schema

See `docs/schema.md` for full MongoDB collections and indexes.
