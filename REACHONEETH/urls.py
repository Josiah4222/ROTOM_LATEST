"""
URL configuration for REACHONEETH project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/4.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.conf import settings
from django.contrib import admin
from django.urls import path, include
from django.conf.urls.static import static
from django.contrib.auth import views as auth_views
from django.shortcuts import render
from django.views.generic.base import RedirectView
from django.templatetags.static import static as static_url

# Custom error handlers
def custom_404(request, exception):
    return render(request, 'rotom/404.html', status=404)

handler404 = custom_404

urlpatterns = [
    path('rotom-secure-admin/', admin.site.urls),  # Changed from 'admin/' for security
    path('', include('rotom.urls')),
    path('dashboard/', include('dashboard.urls')),
    path('logout/', auth_views.LogoutView.as_view(), name='logout'),
]

# Serve media files (Nginx handles this in production, fallback for dev)
urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

# Redirect /logo.png for browsers that auto-request it
urlpatterns += [
    path('logo.png', RedirectView.as_view(url=static_url('images/logo.png'), permanent=True)),
]

