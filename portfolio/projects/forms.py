from django import forms
from .models import Contact


class ContactForm(forms.ModelForm):
    class Meta:
        model = Contact
        # contact_info ni fields ro'yxatiga qo'shamiz
        fields = ['name', 'contact_info', 'message']

        widgets = {
            'name': forms.TextInput(attrs={
                'class': 'form-control bg-dark border-secondary text-white',
                'placeholder': 'Atıńız'
            }),
            'contact_info': forms.TextInput(attrs={
                'class': 'form-control bg-dark border-secondary text-white',
                'placeholder': 'Telegram @yaki telefon nomerińiz'
            }),
            'message': forms.Textarea(attrs={
                'class': 'form-control bg-dark border-secondary text-white',
                'placeholder': 'Xabarıńız',
                'rows': 4
            }),
        }