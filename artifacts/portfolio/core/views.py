import json
from datetime import datetime
from django.shortcuts import render, get_object_or_404
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from django.views.decorators.csrf import csrf_exempt
from .models import Profile, Skill, Project, Experience, Education, Service, Testimonial, BlogPost, ContactMessage


def home(request):
    profile = Profile.objects.first()
    skills = Skill.objects.order_by('sort_order')
    experiences = Experience.objects.all()
    education = Education.objects.order_by('-start_year')
    services = Service.objects.all()
    featured_projects = Project.objects.filter(featured=True).order_by('sort_order')
    testimonials = Testimonial.objects.all()
    blog_posts = BlogPost.objects.filter(is_published=True).order_by('-published_date')[:3]

    # Group skills by category
    skills_by_category = {}
    for skill in skills:
        cat = skill.category or 'General'
        if cat not in skills_by_category:
            skills_by_category[cat] = []
        skills_by_category[cat].append(skill)

    # Stats
    total_projects = Project.objects.count()
    total_skills = Skill.objects.count()
    total_testimonials = Testimonial.objects.count()
    years_of_experience = 0
    for exp in experiences:
        try:
            start = int(exp.start_date[:4])
            end = int(exp.end_date[:4]) if (exp.end_date and not exp.is_current) else datetime.now().year
            years_of_experience = max(years_of_experience, datetime.now().year - start)
        except (ValueError, TypeError):
            pass

    first_name = (profile.full_name or '').split()[0] if profile else 'Alex'

    context = {
        'profile': profile,
        'first_name': first_name,
        'skills_by_category': skills_by_category,
        'experiences': experiences,
        'education': education,
        'services': services,
        'featured_projects': featured_projects,
        'testimonials': testimonials,
        'testimonials_json': json.dumps([
            {
                'client_name': t.client_name,
                'position': t.position,
                'company': t.company,
                'review': t.review,
                'rating': t.rating,
                'image_url': t.image_url or '',
            }
            for t in testimonials
        ]),
        'blog_posts': blog_posts,
        'stats': {
            'total_projects': total_projects,
            'total_skills': total_skills,
            'total_testimonials': total_testimonials,
            'years_of_experience': years_of_experience,
        },
    }
    return render(request, 'home.html', context)


def projects(request):
    all_projects = Project.objects.order_by('sort_order')
    return render(request, 'projects.html', {'all_projects': all_projects})


def project_detail(request, slug):
    project = get_object_or_404(Project, slug=slug)
    return render(request, 'project_detail.html', {'project': project})


def blog(request):
    posts = BlogPost.objects.filter(is_published=True).order_by('-published_date')
    return render(request, 'blog.html', {'posts': posts})


def blog_post(request, slug):
    post = get_object_or_404(BlogPost, slug=slug, is_published=True)
    return render(request, 'blog_post.html', {'post': post})


@require_POST
def contact_submit(request):
    try:
        data = json.loads(request.body)
        name = data.get('name', '').strip()
        email = data.get('email', '').strip()
        subject = data.get('subject', '').strip()
        message = data.get('message', '').strip()

        if not all([name, email, subject, message]):
            return JsonResponse({'error': 'All fields are required.'}, status=400)

        ContactMessage.objects.create(
            name=name,
            email=email,
            subject=subject,
            message=message,
        )
        return JsonResponse({'success': True, 'message': 'Message sent successfully!'})
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)
