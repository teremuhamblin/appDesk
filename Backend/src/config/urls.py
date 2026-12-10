from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/tickets/", include("tickets.urls")),
    path("api/inventory/", include("inventory.urls")),
    path("api/users/", include("users.urls")),
    path("api/knowledge/", include("knowledge.urls")),
    path("api/plugins/", include("plugins.api.urls")),
]
