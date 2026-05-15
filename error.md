# Error Log

## Django API routing
- Error: 404 at `/api/categories`
- Cause: Leading slashes in `store` URL patterns caused a mismatch when included under `api/`.
- Fix: Removed leading slashes in `backend/store/urls.py` for `products/` and `categories/`.

## Frontend products not showing
- Symptom: Products list empty on frontend.
- Cause: CORS blocked requests from Vite dev server.
- Fix: Added `corsheaders` to `INSTALLED_APPS` and allowed `http://localhost:5173` and `http://127.0.0.1:5173` in `CORS_ALLOWED_ORIGINS`.

## Vite JSON parse error
- Error: `Unexpected token '<', "<!doctype ..." is not valid JSON`
- Cause: Fetch target was incorrect due to duplicated `useEffect`/`BASE_URL` logic.
- Fix: Consolidated fetch and set a default `VITE_DJANGO_BASE_URL` fallback.

## Admin panel models missing
- Symptom: Models not visible in Django admin.
- Cause: Models were not registered.
- Fix: Registered `Category`, `Product`, `UserProfile`, `Order`, `OrderItem` in `backend/store/admin.py`.

## DRF serializer typo
- Error: `AttributeError: module 'rest_framework.serializers' has no attribute 'ReadyOnlyField'`
- Cause: Typo in serializer field name.
- Fix: Replaced `ReadyOnlyField` with `ReadOnlyField`.

## DRF serializer redundant source
- Error: `It is redundant to specify source='total' on field 'ReadOnlyField'`
- Cause: `source` identical to field name.
- Fix: Removed the `source` argument from `ReadOnlyField`.

## Vite import resolution (CartContext)
- Error: `Failed to resolve import "../context/CartContext"`
- Cause: `pages/` is outside `src/`, so relative import was wrong.
- Fix: Updated imports to `../src/context/CartContext` in `pages/CartPage.jsx` and `pages/ProductDetails.jsx`.

## React hook reference error
- Error: `useContext is not defined` in `CartContext.jsx`.
- Cause: Missing import for `useContext`.
- Fix: Added `useContext` to React imports.

## Navbar crash
- Error: `Cannot read properties of undefined (reading 'reduce')` in `Navbar.jsx`.
- Cause: `cartItems` was undefined while data loaded.
- Fix: Guarded with `Array.isArray` before calling `reduce`.

## Cart add productId undefined
- Error: `ReferenceError: productId is not defined` in `addToCart`.
- Cause: `productId` variable not defined in scope.
- Fix: Changed `addToCart` to accept `productId` and use it in request body.

## Cart update item_id undefined
- Error: `ReferenceError: item_id is not defined` in `updateQuantity`.
- Cause: Incorrect variable name in request body.
- Fix: Sent `{ item_id: itemId, quantity }`.

## Cart remove/update payload mismatch
- Symptom: Cart updates not reflected reliably.
- Cause: Payload keys didn't match backend expectations.
- Fix: Use `item_id` for remove and update endpoints.

## Cart add duplicates
- Symptom: First add increments quantity by 2.
- Cause: `CartItem` default quantity is 1, and `add_to_cart` added another 1 on create.
- Fix: When created, set quantity to request quantity; otherwise increment.
