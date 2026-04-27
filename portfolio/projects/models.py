from django.db import models

class Skill(models.Model):
    CATEGORY_CHOICES = [
        ('backend', 'Backend'),
        ('database', 'Ma\'lumotlar Bazasi'),
        ('tools', 'Asboblar'),
    ]
    name = models.CharField(max_length=100)
    percentage = models.IntegerField(default=90)
    icon_class = models.CharField(max_length=50, help_text="Masalan: 'fab fa-python'")
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='backend')

    def __str__(self):
        return f"{self.category} - {self.name}"

class Service(models.Model):
    title = models.CharField(max_length=100) # Masalan: "Telegram Botlar"
    description = models.TextField()        # Xizmat haqida qisqacha ma'lumot
    icon_class = models.CharField(max_length=100, help_text="FontAwesome klassi (masalan: fas fa-robot)")
    order = models.IntegerField(default=0)  # Tartib raqami uchun

    def __str__(self):
        return self.title

class Project(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='projects/')
    github_link = models.URLField(blank=True, null=True)
    live_link = models.URLField(blank=True, null=True)
    technologies = models.CharField(max_length=200, help_text="Vergul bilan ajrating")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class Contact(models.Model):
    name = models.CharField(max_length=100)
    message = models.TextField()
    contact_info = models.CharField(max_length=150, verbose_name="Baylanıs usılı")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} dan xabar"



# Create your models here.
