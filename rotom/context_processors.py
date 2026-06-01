from django.utils.html import conditional_escape
from django.utils.safestring import mark_safe
from .models import NavbarPattern, SiteContent


def _bilingual_value(en_value, am_value):
    if not am_value:
        return en_value
    en = conditional_escape(en_value) if en_value else ''
    am = conditional_escape(am_value) if am_value else ''
    return mark_safe(
        f'<span class="lang-en">{en}</span>'
        f'<span class="lang-am">{am}</span>'
    )


def navbar_pattern(request):
    """
    Context processor to make the active navbar pattern, bilingual navbar content,
    and footer content available to all templates automatically.
    """
    try:
        active_pattern = NavbarPattern.objects.filter(is_active=True).first()
    except Exception:
        active_pattern = None

    try:
        items = SiteContent.objects.filter(page='navbar')
        navbar_content = {}
        for obj in items:
            navbar_content[obj.key] = _bilingual_value(obj.value, obj.value_am)
            navbar_content[obj.key + '_raw'] = obj.value
    except Exception:
        navbar_content = {}

    try:
        items = SiteContent.objects.filter(page='footer')
        footer_content = {}
        for obj in items:
            footer_content[obj.key] = _bilingual_value(obj.value, obj.value_am)
            footer_content[obj.key + '_raw'] = obj.value
    except Exception:
        footer_content = {}

    return {
        'navbar_pattern': active_pattern,
        'navbar_content': navbar_content,
        'footer_content': footer_content,
    }
