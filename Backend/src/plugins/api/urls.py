from django.urls import path
from .views import PluginInstall, PluginList, PluginRun

urlpatterns = [
    path("list/", PluginList.as_view(), name="plugin-list"),
    path("run/<str:name>/", PluginRun.as_view(), name="plugin-run"),
    path("install/", PluginInstall.as_view(), name="plugin-install"),
]
