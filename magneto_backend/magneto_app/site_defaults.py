"""Official Avinash Magneto The Mall contact defaults (Raipur). Used when CMS rows are missing."""

MALL_BRAND_NAME = "Avinash Magneto The Mall"

OFFICIAL_ADDRESS = (
    "NH 53, Great Eastern Rd, beside Signature Homes 2, Jivan Vihar, "
    "Labhandih, Raipur, Chhattisgarh 492001"
)

OFFICIAL_SITE_SETTINGS = {
    "name": MALL_BRAND_NAME,
    "tagline": (
        "Raipur's landmark destination for shopping, dining, cinema, and events on G.E. Road."
    ),
    "address": OFFICIAL_ADDRESS,
    "phone": "07712259301",
    "phone_tel": "+917712259301",
    "phone_display": "0771-2259301",
    "email": "info@magnetothemall.com",
    "whatsapp_tel": "917712259301",
    "whatsapp_url": "https://wa.me/917712259301",
    "google_maps_url": (
        "https://www.google.com/maps/place/Magneto+The+Mall/@21.2408218,81.6816857,17z/"
        "data=!3m2!4b1!5s0x3a28dd36ca076017:0x8a3cf6880d525980!4m6!3m5!1s0x3a28dd36c9094f8d:"
        "0x9b52fe998fc169b4!8m2!3d21.2408168!4d81.6842606!16s%2Fg%2F1hdyxwqxg?hl=en&entry=ttu"
    ),
    "google_maps_embed": (
        "https://maps.google.com/maps?q=21.2408168,81.6842606&hl=en&z=17&output=embed"
    ),
    "social": {
        "instagram": (
            "https://www.instagram.com/magnetomall?utm_source=ig_web_button_share_sheet"
            "&igsh=ZDNlZDc0MzIxNw=="
        ),
        "facebook": "http://facebook.com/magnetothemall/",
        "youtube": "https://www.youtube.com/@MagnetoMall",
    },
    "copyright_name": MALL_BRAND_NAME,
}

OFFICIAL_REACH_INFO_DEFAULTS = {
    "connect_kicker": "Connect",
    "connect_title": "Message, details, and directions—in one view",
    "connect_lead": (
        "Share your request on the left; keep address, phone, and map context alongside "
        "for a seamless handoff to our guest teams."
    ),
    "form_kicker": "Private note",
    "form_title": "Send a message",
    "form_subtitle": (
        "Tell us how we should reach you and which studio should own the reply."
    ),
    "reach_kicker": "Visit",
    "reach_title": "Reach us",
    "address": OFFICIAL_ADDRESS,
    "phone": "07712259301",
    "email": "info@magnetothemall.com",
    "map_kicker": "Arrival",
    "map_title": "Getting here",
    "map_lead": (
        "Open in Google Maps for turn-by-turn directions to Avinash Magneto The Mall on G.E. Road."
    ),
    "map_iframe_src": OFFICIAL_SITE_SETTINGS["google_maps_embed"],
}

# Legacy placeholder values shipped in early migrations — replace when reading empty CMS.
LEGACY_PLACEHOLDER_MARKERS = (
    "Grand Plaza",
    "555-0199",
    "magnetomall.example",
    "openstreetmap.org",
)


def is_legacy_placeholder_reach(reach):
    if not reach:
        return True
    blob = f"{reach.address} {reach.phone} {reach.email} {reach.map_iframe_src}"
    return any(marker in blob for marker in LEGACY_PLACEHOLDER_MARKERS)


def ensure_contact_reach_info():
    """Singleton contact row for footer + contact page (official Raipur defaults)."""
    from magneto_app.models import ContactReachInfo

    reach = ContactReachInfo.objects.first()
    if reach and not is_legacy_placeholder_reach(reach):
        return reach

    defaults = dict(OFFICIAL_REACH_INFO_DEFAULTS)
    if reach:
        for key, value in defaults.items():
            setattr(reach, key, value)
        reach.save()
        return reach

    return ContactReachInfo.objects.create(**defaults)


def build_site_settings(reach=None):
    """Flattened settings for global footer / floating actions."""
    settings = {
        **OFFICIAL_SITE_SETTINGS,
        "social": dict(OFFICIAL_SITE_SETTINGS["social"]),
    }
    if reach and not is_legacy_placeholder_reach(reach):
        if reach.address:
            settings["address"] = reach.address
        if reach.phone:
            settings["phone"] = reach.phone
            digits = "".join(c for c in reach.phone if c.isdigit())
            if digits:
                if reach.phone.strip().startswith("+"):
                    settings["phone_tel"] = reach.phone.strip()
                    local = digits[-10:]
                elif digits.startswith("0") and len(digits) >= 11:
                    settings["phone_tel"] = f"+91{digits[1:]}"
                    settings["phone_display"] = f"{digits[:4]}-{digits[4:]}"
                    local = None
                elif len(digits) == 10:
                    settings["phone_tel"] = f"+91{digits}"
                    local = digits
                else:
                    settings["phone_tel"] = f"+{digits}"
                    local = digits[-10:] if len(digits) >= 10 else digits
                if local and len(local) == 10:
                    settings["phone_display"] = f"0{local[:3]}-{local[3:]}"
        if reach.email:
            settings["email"] = reach.email
        if reach.map_iframe_src:
            settings["google_maps_embed"] = reach.map_iframe_src
    return settings


def build_reach_info_payload(reach):
    """Contact page reach_info dict (CMS fields + official fallbacks)."""
    payload = dict(OFFICIAL_REACH_INFO_DEFAULTS)
    if reach:
        for key in OFFICIAL_REACH_INFO_DEFAULTS:
            value = getattr(reach, key, None)
            if value:
                payload[key] = value
    return payload
