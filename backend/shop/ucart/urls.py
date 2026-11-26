
from django.contrib import admin
from django.urls import path
from ucart import views

urlpatterns = [
    path('admin/', admin.site.urls),

    path('upload/', views.upload_product, name='upload_product'),
]
