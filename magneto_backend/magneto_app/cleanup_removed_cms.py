"""Remove CMS rows for sections no longer shown on the live site."""

from magneto_app.models import (
    OfficesSuite,
    OfficesSplitSection,
    OfficesStat,
)


def purge_removed_frontend_sections(stdout=None, style=None):
    """Drop office suite cards and Conclave-specific office copy (clubroom CMS is kept)."""
    suite_count, _ = OfficesSuite.objects.all().delete()

    conclave_splits = OfficesSplitSection.objects.filter(kicker__icontains="conclave")
    conclave_split_count = conclave_splits.count()
    conclave_splits.delete()

    conclave_stats = OfficesStat.objects.filter(value__icontains="conclave")
    conclave_stat_count = conclave_stats.count()
    conclave_stats.delete()

    if stdout and style:
        stdout.write(
            style.SUCCESS(
                f"  Purged suite cards ({suite_count}), "
                f"Conclave splits ({conclave_split_count}), Conclave stats ({conclave_stat_count})"
            )
        )

    return {
        "suites": suite_count,
        "conclave_splits": conclave_split_count,
        "conclave_stats": conclave_stat_count,
    }
