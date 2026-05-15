# Interview Questions and Answers - ECom Project

## Quick review (cheat sheet)
- Stack: React + Vite frontend, Django + DRF backend, MySQL database, JWT auth.
- Core flows: Browse products -> Product detail -> Cart -> Checkout -> Order.
- Auth: JWT via `rest_framework_simplejwt`, tokens stored in `localStorage`.
- Admin: Staff-only product CRUD at `/api/admin/products/`.
- Frontend routing: React Router + `PrivateRouter` for protected routes.
- Cart logic: `CartContext` syncs with backend; add/update/remove/clear.

## Frontend role focus
- How is routing handled on the frontend?
	Answer: React Router manages routes in `App.jsx`, including protected routes using a `PrivateRouter` wrapper.
- How do you structure pages vs components?
	Answer: Pages live in `src/pages`, while reusable UI pieces live in `src/components`.
- How do you fetch data and handle loading/error states?
	Answer: Pages use `fetch`/`authFetch` with local `loading` and `error` state to control UI feedback.
- How do you manage authentication tokens on the client?
	Answer: Tokens are stored in `localStorage` via `saveToken`; `authFetch` reads the access token to attach `Authorization` headers.
- How do you protect private routes?
	Answer: `PrivateRouter` checks for an access token and redirects to `/login` if missing.
- How does the cart state flow through the app?
	Answer: Cart state is centralized in `CartContext`, which loads from the backend and exposes cart actions (add, update, remove, clear).
- How do you handle animations and page transitions?
	Answer: Framer Motion is used for page section reveals and hover animations.
- How do you handle form validation in Login/Register/Checkout?
	Answer: Frontend relies on required fields, basic state validation, and backend validation responses to show errors.
- How do you handle environment configuration (API base URL)?
	Answer: The base URL uses `VITE_DJANGO_BASE_URL` with a local default fallback.
- How do you optimize performance for product lists and images?
	Answer: Use lazy-loading for images, pagination for products, and caching on the backend if needed.
- How would you test frontend forms and flows?
	Answer: Use component tests for forms and E2E for login/cart/checkout.
- How would you debug a frontend blank screen issue?
	Answer: Check browser console errors and React router routes.

## Backend role focus
- What endpoints are exposed, and which are public vs protected?
	Answer: Public: product list/details, categories, register, token. Protected: cart endpoints, orders, admin CRUD endpoints.
- How is JWT authentication implemented?
	Answer: `rest_framework_simplejwt` provides token endpoints, and `JWTAuthentication` is set in `REST_FRAMEWORK`.
- How do you enforce admin-only access for product CRUD?
	Answer: Admin endpoints check `request.user.is_staff`/`is_superuser` and return 403 if not authorized.
- How is cart data modeled and updated?
	Answer: Cart and CartItems store user-specific items, and API endpoints update quantity and totals.
- How do you prevent double-add or quantity bugs?
	Answer: When adding, set quantity on create and increment only when the item already exists.
- How do you handle product image uploads?
	Answer: Images are sent via multipart/form-data, stored with `ImageField`, and served via `MEDIA_URL`.
- How do you validate input for orders and registration?
	Answer: Orders validate phone and non-empty cart. Registration validates password match in serializer.
- What error handling strategy is used for API responses?
	Answer: Return structured JSON with `error` or `message` and HTTP status codes for invalid inputs.
- How do you structure serializers and why?
	Answer: Product includes nested category data, cart exposes items and computed totals, and registration uses a custom serializer for password matching.
- What tests would you write for cart logic?
	Answer: Add/remove/update quantity, ensure totals update, and verify cart clearing.
- How would you test admin product CRUD endpoints?
	Answer: Verify 403 for non-admins, and CRUD success for staff users.
- How would you debug a 500 error in the order API?
	Answer: Inspect Django logs, reproduce with known payload, and validate model queries.
- How would you troubleshoot CORS problems?
	Answer: Confirm origin in `CORS_ALLOWED_ORIGINS` and verify preflight responses.

## Full-stack role focus
- What problem does this project solve, and who is the target user?
	Answer: It provides a simple e-commerce flow for browsing products, managing a cart, and placing orders. Target users are shoppers and admins who need to manage the catalog.
- Walk me through the app from landing page to checkout.
	Answer: Users land on the product list, view a product detail, add to cart, review cart, and proceed to checkout. Checkout posts an order and clears the cart.
- What is the overall architecture (frontend + backend + database)?
	Answer: React + Vite frontend, Django + DRF backend, and a relational DB (MySQL) for persistence. JWT is used for auth.
- What are the core domain models and their relationships?
	Answer: Category has many Products. Cart belongs to a User and has many CartItems. Order belongs to a User and has many OrderItems. CartItem and OrderItem link Products to Cart/Order with quantity and price.
- Explain the relationships between Product, Category, Cart, CartItem, Order, and OrderItem.
	Answer: Category has many Products. Cart belongs to a User and has many CartItems. Orders belong to Users and have OrderItems linked to Products.
- How is total cost calculated for a cart and for an order?
	Answer: Cart total is computed by summing item quantity * product price. Order total is computed similarly at order time.
- What trade-offs exist in storing cart per user?
	Answer: It simplifies persistence for logged-in users but requires a strategy for guests.
- How would you handle guest carts or merging carts on login?
	Answer: Store a guest cart in localStorage and merge with user cart on login based on product ID.
- How do you protect authenticated endpoints?
	Answer: Use `IsAuthenticated` on views and require JWT tokens in `Authorization` headers.
- How do you secure admin operations on products?
	Answer: Check `is_staff` or `is_superuser` and limit endpoints to authenticated users.
- How do you prevent unauthorized access to cart endpoints?
	Answer: Use JWT auth and check the user in cart queries (cart per user).
- How do you protect against common API vulnerabilities?
	Answer: Validate inputs, limit permissions, use CSRF protections where applicable, and keep dependencies updated.
- What environment variables are needed to run the app?
	Answer: DB credentials in backend `.env`, and `VITE_DJANGO_BASE_URL` in frontend.
- What steps are required to run the project locally?
	Answer: Install backend deps, run migrations, start Django; install frontend deps, start Vite.
- How do you handle media/static files in production?
	Answer: Serve via a CDN or cloud storage (e.g., S3), and configure Django media/static settings.
- How would you deploy the frontend and backend separately?
	Answer: Host frontend on a static host (Vercel/Netlify) and backend on a server/container.
- How would you paginate products?
	Answer: Add pagination in DRF and request page params from the frontend.
- How would you handle large image uploads?
	Answer: Limit file size, use async uploads, and process/rescale images on the backend.
- How would you cache product lists?
	Answer: Use server-side caching (Redis) and HTTP caching headers.
- How would you optimize cart and checkout performance?
	Answer: Minimize queries, prefetch related data, and use efficient serializers.
- How would you debug a 401 Unauthorized response?
	Answer: Verify login token exists, check `Authorization` header, and ensure endpoint requires auth.
- How would you implement search and filtering?
	Answer: Add query params and DRF filters, then update UI controls to request filtered data.
- How would you add user profiles and order history?
	Answer: Add profile endpoints and an orders list endpoint scoped to the user.
- How would you implement payment gateway integration?
	Answer: Create a payment intent endpoint and handle confirmation callbacks securely.
- How would you add admin analytics and dashboards?
	Answer: Aggregate orders and revenue stats in new admin endpoints and visualize in the frontend.
