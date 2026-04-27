from django.shortcuts import render,redirect
from .models import Project, Skill,Service
from .forms  import ContactForm
from django.contrib import messages


def home(request):
    services = Service.objects.all().order_by('order')
    projects = Project.objects.all().order_by('-created_at')
    skills = Skill.objects.all()
    backend_skills = Skill.objects.filter(category='backend')
    db_skills = Skill.objects.filter(category='database')
    tool_skills = Skill.objects.filter(category='tools')

    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, "Xabarıńız jiberildi! Tez arada baylanısaman.")
            return redirect('home')
    else:
        form = ContactForm()

    context = {
        'projects': projects,
        'skills': skills,
        'form': form,
        'services': services,
        'backend_skills': backend_skills,
        'db_skills': db_skills,
        'tool_skills': tool_skills,
    }
    return render(request, 'index.html', context)