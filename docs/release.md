# Release checklist

1. Confirm the target owner, public visibility, repository history, protection rules and branch tips.
2. Verify the author email is safe for public history. Inspect every new file and commit for private data, secrets and unsupported claims. Review asset rights and metadata.
3. In a clean copy run npm ci, npm run check and the Chromium suite. Review accessibility, console errors, case study sources, the mobile menu and both themes.
4. Require passing development checks for the exact release commit. Merge with history intact. Respect any required reviews.
5. Confirm the Pages environment and deployed SHA. Test HTTPS, deep links, robots, sitemap, share metadata and missing routes in a fresh browser.
6. For regressions, revert the affected ordinary commit on a repair branch and repeat review and release. Preserve published history.
