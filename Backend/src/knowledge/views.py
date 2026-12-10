from rest_framework.permissions import IsAuthenticated
from rest_framework.viewsets import ModelViewSet
from .models import Article
from .serializers import ArticleSerializer


class ArticleViewSet(ModelViewSet):
    queryset = Article.objects.all().order_by("pk")
    serializer_class = ArticleSerializer
    permission_classes = [IsAuthenticated]
