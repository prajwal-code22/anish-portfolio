import json
from django.db import models


class JsonTextField(models.TextField):
    """Reads JSON from a text/json column that psycopg2 may already have parsed."""

    def from_db_value(self, value, expression, connection):
        if value is None:
            return []
        if isinstance(value, (list, dict)):
            return value
        try:
            return json.loads(value)
        except (TypeError, ValueError):
            return []

    def to_python(self, value):
        if isinstance(value, (list, dict)):
            return value
        if value is None:
            return []
        try:
            return json.loads(value)
        except (TypeError, ValueError):
            return []


class Profile(models.Model):
    full_name = models.TextField()
    designation = models.TextField()
    professional_title = models.TextField(default='')
    short_bio = models.TextField()
    about_content = models.TextField(null=True, blank=True)
    profile_image_url = models.TextField(null=True, blank=True)
    cover_image_url = models.TextField(null=True, blank=True)
    resume_url = models.TextField(null=True, blank=True)
    email = models.TextField(null=True, blank=True)
    phone = models.TextField(null=True, blank=True)
    address = models.TextField(null=True, blank=True)
    github_url = models.TextField(null=True, blank=True)
    linkedin_url = models.TextField(null=True, blank=True)
    twitter_url = models.TextField(null=True, blank=True)
    instagram_url = models.TextField(null=True, blank=True)
    facebook_url = models.TextField(null=True, blank=True)

    class Meta:
        managed = False
        db_table = 'profile'


class Skill(models.Model):
    name = models.TextField()
    percentage = models.IntegerField()
    icon_class = models.TextField(null=True, blank=True)
    category = models.TextField(default='General')
    sort_order = models.IntegerField(default=0)

    class Meta:
        managed = False
        db_table = 'skills'
        ordering = ['sort_order']


class Project(models.Model):
    title = models.TextField()
    slug = models.TextField(unique=True)
    thumbnail_url = models.TextField(null=True, blank=True)
    gallery_images = JsonTextField(default='[]')
    short_description = models.TextField()
    full_description = models.TextField(null=True, blank=True)
    technologies = JsonTextField(default='[]')
    github_url = models.TextField(null=True, blank=True)
    live_url = models.TextField(null=True, blank=True)
    featured = models.BooleanField(default=False)
    created_at = models.DateTimeField()
    sort_order = models.IntegerField(default=0)

    class Meta:
        managed = False
        db_table = 'projects'
        ordering = ['sort_order']


class Experience(models.Model):
    company_name = models.TextField()
    position = models.TextField()
    start_date = models.TextField()
    end_date = models.TextField(null=True, blank=True)
    is_current = models.BooleanField(default=False)
    description = models.TextField(null=True, blank=True)
    company_logo_url = models.TextField(null=True, blank=True)

    class Meta:
        managed = False
        db_table = 'experiences'


class Education(models.Model):
    institution = models.TextField()
    degree = models.TextField()
    faculty = models.TextField(null=True, blank=True)
    start_year = models.IntegerField()
    end_year = models.IntegerField(null=True, blank=True)
    description = models.TextField(null=True, blank=True)

    class Meta:
        managed = False
        db_table = 'education'
        ordering = ['-start_year']


class Service(models.Model):
    title = models.TextField()
    description = models.TextField()
    icon = models.TextField(null=True, blank=True)
    image_url = models.TextField(null=True, blank=True)

    class Meta:
        managed = False
        db_table = 'services'


class Testimonial(models.Model):
    client_name = models.TextField()
    position = models.TextField()
    company = models.TextField()
    image_url = models.TextField(null=True, blank=True)
    review = models.TextField()
    rating = models.IntegerField(default=5)

    class Meta:
        managed = False
        db_table = 'testimonials'


class BlogPost(models.Model):
    title = models.TextField()
    slug = models.TextField(unique=True)
    featured_image_url = models.TextField(null=True, blank=True)
    short_description = models.TextField()
    content = models.TextField(null=True, blank=True)
    author = models.TextField(null=True, blank=True)
    published_date = models.DateTimeField()
    is_published = models.BooleanField(default=True)

    class Meta:
        managed = False
        db_table = 'blog_posts'
        ordering = ['-published_date']


class ContactMessage(models.Model):
    name = models.TextField()
    email = models.TextField()
    subject = models.TextField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        managed = False
        db_table = 'contact_messages'
