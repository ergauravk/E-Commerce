from django.urls import  path
from . import views
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path("register/", views.register, name="register"),
    path("token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("products/", views.get_products, name="product_list"),
    path("admin/products/", views.admin_products, name="admin_products"),
    path("admin/products/<int:pk>/", views.admin_product_detail, name="admin_product_detail"),
    path("products/<int:pk>/", views.get_product, name="product_detail"),
    path("categories/", views.get_categories, name="category_list"),

    path("cart/", views.get_cart, name="cart_detail"),
    path("cart/add/", views.add_to_cart, name="add_to_cart"),
    path("cart/remove/", views.remove_from_cart, name="remove_from_cart"),
    path("cart/update/", views.update_cart_quantity, name="update_cart_quantity"),
    path("orders/create", views.create_order, name="create_order"),
]

