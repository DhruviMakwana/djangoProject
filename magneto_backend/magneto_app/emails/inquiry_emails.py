import logging
from datetime import datetime

from django.conf import settings
from django.core.mail import EmailMultiAlternatives, send_mail
from django.template.loader import render_to_string
from django.utils.html import escape

from magneto_app.site_defaults import OFFICIAL_SITE_SETTINGS

logger = logging.getLogger(__name__)

INQUIRY_TEAM_LABELS = {
    "visit": "guest relations",
    "guest": "guest services",
    "leasing": "leasing",
    "events": "events",
    "cinema": "cinema hospitality",
    "club": "Club Room",
    "offices": "workplace services",
    "feedback": "guest relations",
    "other": "concierge",
}

INQUIRY_SUBJECTS = {
    "events": "Thank you for your event enquiry — Avinash Magneto The Mall",
    "club": "Thank you for your Club Room enquiry — Avinash Magneto The Mall",
    "guest": "Thank you for contacting Guest Services — Avinash Magneto The Mall",
    "visit": "Thank you for reaching out — Avinash Magneto The Mall",
    "leasing": "Thank you for your leasing enquiry — Avinash Magneto The Mall",
    "cinema": "Thank you for your cinema enquiry — Avinash Magneto The Mall",
    "offices": "Thank you for your offices enquiry — Avinash Magneto The Mall",
    "feedback": "Thank you for your feedback — Avinash Magneto The Mall",
    "other": "Thank you for contacting Avinash Magneto The Mall",
}


def _thank_you_subject(inquiry):
    return INQUIRY_SUBJECTS.get(
        inquiry.inquiry_type,
        "Thank you for contacting Avinash Magneto The Mall",
    )


def _email_context(inquiry):
    team = INQUIRY_TEAM_LABELS.get(inquiry.inquiry_type, "concierge")
    site_url = getattr(settings, "SITE_PUBLIC_URL", "https://www.magnetothemall.com").rstrip("/")
    return {
        "name": inquiry.name,
        "subject": inquiry.subject,
        "inquiry_type_display": inquiry.get_inquiry_type_display(),
        "team_label": team,
        "phone": inquiry.phone or "",
        "message": escape(inquiry.message),
        "phone_display": OFFICIAL_SITE_SETTINGS["phone_display"],
        "phone_tel": OFFICIAL_SITE_SETTINGS["phone_tel"],
        "mall_email": OFFICIAL_SITE_SETTINGS["email"],
        "address": OFFICIAL_SITE_SETTINGS["address"],
        "contact_url": f"{site_url}/contact",
        "site_url": site_url,
        "logo_url": f"{site_url}/brand/avinash-magneto-logo.png",
        "instagram_url": OFFICIAL_SITE_SETTINGS["social"]["instagram"],
        "facebook_url": OFFICIAL_SITE_SETTINGS["social"]["facebook"],
        "youtube_url": OFFICIAL_SITE_SETTINGS["social"]["youtube"],
        "maps_url": OFFICIAL_SITE_SETTINGS["google_maps_url"],
        "year": datetime.now().year,
    }


def _thank_you_plain_body(inquiry):
    ctx = _email_context(inquiry)
    lines = [
        f"Dear {ctx['name']},",
        "",
        "Thank you for getting in touch with Avinash Magneto The Mall, Raipur.",
        f"We have received your {ctx['inquiry_type_display']} enquiry: {ctx['subject']}",
        f"Our {ctx['team_label']} team will review your message and respond as soon as possible.",
        "",
        "— Summary of your submission —",
        f"Subject: {ctx['subject']}",
    ]
    if ctx["phone"]:
        lines.append(f"Phone: {ctx['phone']}")
    lines.extend(
        [
            "",
            inquiry.message,
            "",
            f"If you need immediate assistance, call us at {ctx['phone_display']} or visit {ctx['contact_url']}.",
            "",
            "Warm regards,",
            "Avinash Magneto The Mall",
            ctx["address"],
            ctx["mall_email"],
        ]
    )
    return "\n".join(lines)


def _thank_you_html_body(inquiry):
    return render_to_string(
        "emails/inquiry_thank_you.html",
        _email_context(inquiry),
    )


def _staff_notify_email():
    return getattr(settings, "INQUIRY_NOTIFY_EMAIL", OFFICIAL_SITE_SETTINGS["email"])


def _staff_notification_subject(inquiry):
    team = INQUIRY_TEAM_LABELS.get(inquiry.inquiry_type, "concierge")
    return f"New {inquiry.get_inquiry_type_display()} — {inquiry.subject}"


def _staff_notification_body(inquiry):
    lines = [
        f"New enquiry for {INQUIRY_TEAM_LABELS.get(inquiry.inquiry_type, 'concierge')}:",
        "",
        f"Type: {inquiry.get_inquiry_type_display()}",
        f"Name: {inquiry.name}",
        f"Email: {inquiry.email}",
    ]
    if inquiry.phone:
        lines.append(f"Phone: {inquiry.phone}")
    lines.extend(
        [
            f"Subject: {inquiry.subject}",
            "",
            inquiry.message,
            "",
            f"Submitted: {inquiry.submitted_at}",
        ]
    )
    return "\n".join(lines)


def send_inquiry_thank_you_email(inquiry):
    """Send a branded HTML thank-you email to the submitter. Returns True if sent."""
    if not getattr(settings, "EMAIL_HOST_USER", ""):
        logger.warning("EMAIL_HOST_USER not set; skipping inquiry thank-you email")
        return False

    from_email = getattr(settings, "DEFAULT_FROM_EMAIL", settings.EMAIL_HOST_USER)
    subject = _thank_you_subject(inquiry)
    plain_body = _thank_you_plain_body(inquiry)
    html_body = _thank_you_html_body(inquiry)

    try:
        message = EmailMultiAlternatives(
            subject=subject,
            body=plain_body,
            from_email=from_email,
            to=[inquiry.email],
        )
        message.attach_alternative(html_body, "text/html")
        message.send(fail_silently=False)
        return True
    except Exception:
        logger.exception("Failed to send inquiry thank-you email to %s", inquiry.email)
        return False


def send_inquiry_staff_notification(inquiry):
    """Notify mall team of a new enquiry. Returns True if sent."""
    if not getattr(settings, "EMAIL_HOST_USER", ""):
        logger.warning("EMAIL_HOST_USER not set; skipping inquiry staff notification")
        return False

    notify_to = _staff_notify_email()
    if not notify_to:
        return False

    from_email = getattr(settings, "DEFAULT_FROM_EMAIL", settings.EMAIL_HOST_USER)
    try:
        send_mail(
            subject=_staff_notification_subject(inquiry),
            message=_staff_notification_body(inquiry),
            from_email=from_email,
            recipient_list=[notify_to],
            fail_silently=False,
        )
        return True
    except Exception:
        logger.exception("Failed to send inquiry staff notification for %s", inquiry.email)
        return False
