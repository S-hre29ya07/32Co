# Database Schema (MongoDB)

## Collections

- users
  - email: string (unique, indexed)
  - passwordHash: string
  - role: 'customer' | 'admin'
  - createdAt, updatedAt

- products
  - name: string
  - description?: string
  - price: number (>=0)
  - stockQuantity: number (>=0)
  - categoryId: string (indexed)
  - createdAt, updatedAt

- carts
  - userId: ObjectId<User> (unique, indexed)
  - items: [{ productId: ObjectId<Product>, quantity: number (>=1) }]
  - createdAt, updatedAt

- orders
  - userId: ObjectId<User> (indexed)
  - items: [{ productId, name, price, quantity }]
  - totalPrice: number (>=0)
  - createdAt, updatedAt

## Indexes

- users: email unique
- products: categoryId, createdAt desc (via query sort)
- carts: userId unique
- orders: userId, createdAt desc (via query sort)

## Notes

- Stock is decremented at order placement.
- No distributed locks; single instance suitable for this take-home scope.
- Category modeled as string for simplicity.
