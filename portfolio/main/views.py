from django.shortcuts import render
from .models import Profile, Skill, Project, Education, Contact


def home(request):
    context = {
        'profiles': Profile.objects.all(),
        'skills': Skill.objects.all(),
        'projects': Project.objects.all(),
        'education': Education.objects.all(),
        'contacts': Contact.objects.all(),
    }
    return render(request, 'home.html', context)
