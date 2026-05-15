from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.contrib.auth.models import User
from rest_framework import status
from .models import Product, Category, Cart, CartItem, Order, OrderItem
from .serializers import ProductSerializer, CategorySerializer, CartSerializer, CartItemSerializer, UserSerializer


def _is_staff_user(user):
    return user and (user.is_staff or user.is_superuser)

@api_view(["GET"])
def get_products(request):
    products = Product.objects.all()
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)

@api_view(["GET"])
def get_product(request, pk):
    try:
        product = Product.objects.get(pk=pk)
    except Product.DoesNotExist:
        return Response({"error": "Product not found"}, status=404)
    
    serializer = ProductSerializer(product)
    return Response(serializer.data)


@api_view(["GET"])
def get_categories(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_cart(request):
    cart, created = Cart.objects.get_or_create(user=request.user)
    serializer = CartSerializer(cart)
    return Response(serializer.data)

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def add_to_cart(request):
    product_id = request.data.get("product_id")
    quantity = request.data.get("quantity", 1)

    try:
        product = Product.objects.get(id=product_id)
    except Product.DoesNotExist:
        return Response({"error": "Product not found"}, status=404)

    cart, created = Cart.objects.get_or_create(user=request.user)
    cart_item, created = CartItem.objects.get_or_create(cart=cart, product=product)
    if created:
        cart_item.quantity = quantity
    else:
        cart_item.quantity += quantity
    cart_item.save()

    serializer = CartSerializer(cart)
    return Response({'message': 'Product added to cart', 'cart': serializer.data})

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def remove_from_cart(request):
    item_id = request.data.get("item_id")
    try:
        cart_item = CartItem.objects.filter(id=item_id)
        cart_item.delete()
        return Response({"message": "Item removed from cart"})
    except CartItem.DoesNotExist:
        return Response({"error": "Cart item not found"}, status=404)
    
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def update_cart_quantity(request):
    item_id = request.data.get("item_id")
    quantity = request.data.get("quantity")

    if not item_id or quantity is None:
        return Response({"error": "Item ID and quantity are required"}, status=400)
    try:
        item=CartItem.objects.get(id=item_id)
        if int(quantity) <= 0:
            item.delete()
            return Response({"message": "Item removed from cart"})
        
        item.quantity = quantity
        item.save()
        serializer = CartItemSerializer(item)
        return Response({'message': 'Cart item updated', 'item': serializer.data})
    except CartItem.DoesNotExist:
        return Response({"error": "Cart item not found"}, status=404)
    
        
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_order(request):
    try:
        data = request.data
        name = data.get("name")
        address = data.get("address")
        phone = data.get("phone")
        payment_method = data.get("payment_method","COD")
        # validate phone
        if not phone.isdigit() or len(phone) < 10:
            return Response({"error": "Invalid phone number"}, status=400)
        # Get user cart
        cart, created = Cart.objects.get_or_create(user=request.user)
        if cart.items.count() == 0:
            return Response({"error": "Cart is empty"}, status=400)
        total=sum([item.product.price * item.quantity for item in cart.items.all()])
        
        order = Order.objects.create(
            user=request.user,
            total_amount=total)
        for item in cart.items.all():
            OrderItem.objects.create(
                order=order,
                product=item.product,
                quantity=item.quantity,
                price=item.product.price
            )
        # Clear cart
        cart.items.all().delete()
        return Response({"message": "Order created successfully", "order_id": order.id}, status=201)
    except Exception as e:
        return Response({"error": str(e)}, status=500)
    
    
@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
def admin_products(request):
    if not _is_staff_user(request.user):
        return Response({"error": "Admin permission required"}, status=403)

    if request.method == "GET":
        products = Product.objects.all().order_by("-created_at")
        return Response(ProductSerializer(products, many=True).data)

    category_id = request.data.get("category")
    name = request.data.get("name")
    description = request.data.get("description", "")
    price = request.data.get("price")
    image = request.FILES.get("image")

    if not category_id or not name or price is None:
        return Response({"error": "category, name, and price are required"}, status=400)

    try:
        category = Category.objects.get(id=category_id)
    except Category.DoesNotExist:
        return Response({"error": "Invalid category"}, status=400)

    product = Product.objects.create(
        category=category,
        name=name,
        description=description,
        price=price,
        image=image if image else None,
    )

    return Response(ProductSerializer(product).data, status=201)


@api_view(["PATCH", "PUT", "DELETE"])
@permission_classes([IsAuthenticated])
def admin_product_detail(request, pk):
    if not _is_staff_user(request.user):
        return Response({"error": "Admin permission required"}, status=403)

    try:
        product = Product.objects.get(pk=pk)
    except Product.DoesNotExist:
        return Response({"error": "Product not found"}, status=404)

    if request.method == "DELETE":
        product.delete()
        return Response({"message": "Product deleted"})

    category_id = request.data.get("category")
    if category_id:
        try:
            product.category = Category.objects.get(id=category_id)
        except Category.DoesNotExist:
            return Response({"error": "Invalid category"}, status=400)

    name = request.data.get("name")
    if name is not None:
        product.name = name

    description = request.data.get("description")
    if description is not None:
        product.description = description

    price = request.data.get("price")
    if price is not None:
        product.price = price

    image = request.FILES.get("image")
    if image is not None:
        product.image = image

    product.save()
    return Response(ProductSerializer(product).data)


@api_view(["POST"])
@permission_classes([AllowAny])
def register(request):
    
    from .serializers import RegisterSerializer
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response(
            {"message": "User registered successfully", "user": UserSerializer(user).data},
            status=status.HTTP_201_CREATED,
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


