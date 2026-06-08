from django.core.management.base import BaseCommand
from magneto_app.models import PrivacyPolicy


PRIVACY_HTML = """
<h2>Introduction</h2>
<p>Avinash Magneto Mall (“Magneto Mall”, “we”, “us”) respects your privacy. This policy explains how we collect, use, and protect personal information when you visit our centre, use our website, join loyalty programmes, or contact guest services.</p>

<h2>Information we collect</h2>
<p>We may collect information you provide directly, such as your name, email address, phone number, and enquiry details when you subscribe to updates, book events, request leasing information, or contact concierge services.</p>
<p>We may automatically collect technical data when you use our website, including device type, browser, pages viewed, and approximate location derived from IP address, through cookies and similar technologies described below.</p>

<h2>How we use your information</h2>
<ul>
<li>To respond to enquiries and provide guest services</li>
<li>To send marketing communications where you have opted in</li>
<li>To improve our website, security, and mall operations</li>
<li>To comply with legal obligations and protect our legitimate business interests</li>
</ul>

<h2>Sharing of information</h2>
<p>We do not sell your personal data. We may share information with trusted service providers who assist with hosting, email delivery, analytics, payment processing, or event operations, subject to confidentiality obligations. We may disclose information if required by law or to protect the safety of guests and staff.</p>

<h2>Cookies</h2>
<p>Our website uses cookies to remember preferences, measure traffic, and improve performance. You can control cookies through your browser settings. Disabling certain cookies may limit some site features.</p>

<h2>Data retention &amp; security</h2>
<p>We retain personal data only as long as necessary for the purposes described in this policy or as required by law. We apply reasonable technical and organisational measures to protect information against unauthorised access, loss, or misuse.</p>

<h2>Your rights</h2>
<p>Depending on applicable law, you may request access, correction, deletion, or restriction of your personal data, or withdraw consent for marketing. To exercise these rights, contact us using the details below.</p>

<h2>Children</h2>
<p>Our services are not directed at children under 16. We do not knowingly collect personal data from children without appropriate parental consent.</p>

<h2>Changes to this policy</h2>
<p>We may update this privacy policy from time to time. Material changes will be reflected on this page with an updated revision date.</p>

<h2>Contact</h2>
<p>For privacy questions or requests, contact Magneto Mall Guest Services via our <a href="/contact">contact page</a> or visit the concierge desk during opening hours.</p>
"""


class Command(BaseCommand):
    help = "Seeds or updates the Magneto Mall Privacy Policy page content"

    def handle(self, *args, **options):
        policy = PrivacyPolicy.objects.first()
        if policy is None:
            PrivacyPolicy.objects.create(
                title="Privacy Policy",
                description=PRIVACY_HTML.strip(),
            )
            self.stdout.write(self.style.SUCCESS("Created Privacy Policy content."))
        else:
            policy.title = "Privacy Policy"
            policy.description = PRIVACY_HTML.strip()
            policy.save()
            self.stdout.write(self.style.SUCCESS("Updated Privacy Policy content."))


def run(stdout, style, **options):
    cmd = Command()
    cmd.stdout = stdout
    cmd.style = style
    cmd.handle(**options)
