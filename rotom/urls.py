from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('achievements/', views.achievements, name='achievements'),
    path('journies/', views.journies, name='journies'),
    path('centerbased/', views.centerbased, name='centerbased'),
    path('homebased/', views.homebased, name='homebased'),
    path('ourstory/', views.ourstory, name='ourstory'),
    path('aboutus/', views.aboutus, name='aboutus'),
    path('ourplan/', views.ourplan, name='ourplan'),
    path('take-action/', views.take_action, name='take_action'),
    path('volunteer/', views.volunteer, name='volunteer'),
    path('events/', views.events_view, name='events'),
    path('events/<int:event_id>/', views.event_detail, name='event_detail'),
    path('donate/', views.donate, name='donate'),
    path('payment/callback/', views.payment_callback, name='payment_callback'),
    path('champions/', views.champions, name='champion'),
    path('payment/success/', views.payment_success, name='payment_success'),
    # path('feeding-registration/', views.feeding_registration, name='feeding_registration'),
    path('subscribe/', views.subscribe, name='subscribe'),
    path('stories/', views.stories, name='stories'),
    path('blog/', views.blog, name='blog'),
    path('blog/<int:post_id>/', views.blog_detail, name='blog_detail'),
    path('newsletter/', views.newsletter_view, name='newsletter'),
    path('content-check/', views.content_check, name='content_check'),
]