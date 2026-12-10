from django.conf import settings
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView
from plugins.kernel import kernel
from plugins.marketplace.installer import install_from_zip
from plugins.registry import registry


class PluginList(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        plugins = [
            {"name": plugin.name, "version": plugin.version, "description": plugin.description}
            for plugin in registry.all()
        ]
        return Response(plugins)


class PluginRun(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request, name):
        result = kernel.run_plugin(name, data=request.data)
        if result is None:
            return Response({"detail": "Plugin not found or returned no result."}, status=status.HTTP_404_NOT_FOUND)
        return Response(result)


class PluginInstall(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request):
        if not settings.ALLOW_REMOTE_PLUGIN_INSTALLATION:
            return Response(
                {"detail": "Remote plugin installation is disabled by the server operator."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )
        url = request.data.get("url")
        if not isinstance(url, str) or not url.strip():
            return Response({"url": "A plugin archive URL is required."}, status=status.HTTP_400_BAD_REQUEST)
        try:
            result = install_from_zip(url.strip())
        except (ValueError, OSError) as exc:
            return Response({"detail": str(exc)}, status=status.HTTP_400_BAD_REQUEST)
        return Response(result, status=status.HTTP_201_CREATED)
