from rest_framework.permissions import IsAuthenticated
from rest_framework.viewsets import ModelViewSet
from .models import Asset
from .serializers import AssetSerializer


class AssetViewSet(ModelViewSet):
    queryset = Asset.objects.all().order_by("pk")
    serializer_class = AssetSerializer
    permission_classes = [IsAuthenticated]
