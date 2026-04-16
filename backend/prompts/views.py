import json
import redis
from django.http import JsonResponse
from django.conf import settings
from .models import Prompt
from django.views.decorators.csrf import csrf_exempt

# connect to Redis
r = redis.Redis(host=settings.REDIS_HOST, port=settings.REDIS_PORT, db=0, decode_responses=True)

@csrf_exempt
def prompt_list_create(request):
    if request.method == "GET":
        prompts = Prompt.objects.all().order_by('-created_at')
        # Return list of dictionaries
        data = list(prompts.values("id", "title", "complexity", "created_at"))
        return JsonResponse(data, safe=False)

    elif request.method == "POST":
        try:
            body = json.loads(request.body)
            title = body.get('title', '').strip()
            content = body.get('content', '').strip()
            complexity = body.get('complexity')

            # Validation
            if len(title) < 3:
                return JsonResponse({'error': 'Title must be at least 3 characters.'}, status=400)
            if len(content) < 20:
                return JsonResponse({'error': 'Content must be at least 20 characters.'}, status=400)
            
            try:
                complexity = int(complexity)
                if complexity < 1 or complexity > 10:
                    return JsonResponse({'error': 'Complexity must be between 1 and 10.'}, status=400)
            except (ValueError, TypeError):
                return JsonResponse({'error': 'Invalid complexity.'}, status=400)

            prompt = Prompt.objects.create(
                title=title,
                content=content,
                complexity=complexity
            )
            return JsonResponse({
                'id': prompt.id,
                'title': prompt.title,
                'content': prompt.content,
                'complexity': prompt.complexity,
                'created_at': prompt.created_at
            }, status=201)
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Invalid JSON body.'}, status=400)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)

@csrf_exempt
def prompt_detail(request, pk):
    if request.method == "GET":
        try:
            prompt = Prompt.objects.get(id=pk)
            
            # Redis integration for views counter
            key = f"prompt:{prompt.id}:views"
            try:
                view_count = r.incr(key)
            except Exception as e:
                # Fallback if Redis is down
                print('Redis Error:', e)
                view_count = 1

            return JsonResponse({
                'id': prompt.id,
                'title': prompt.title,
                'content': prompt.content,
                'complexity': prompt.complexity,
                'created_at': prompt.created_at,
                'view_count': view_count
            })
        except Prompt.DoesNotExist:
            return JsonResponse({'error': 'Prompt not found.'}, status=404)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
