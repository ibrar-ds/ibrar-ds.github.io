# GitHub Pages

Set Settings → Pages → Build and deployment → Source to GitHub Actions. Use the root domain with HTTPS. Review any environment protection requirements.

The Portfolio workflow in .github/workflows/pages.yml checks pushes to development and main, pull requests to main and manual runs. It installs locked packages on the pinned Node version, validates the static export and runs Chromium. Development and pull requests cannot upload or deploy Pages artifacts.

After successful main checks, the build packages only ./out, including index.html and _next at the root. The deployment job configures Pages and publishes that artifact to github-pages using short-lived credentials. Production deployments run serially. To retry after correcting settings, dispatch Portfolio on main once and verify the run SHA against the branch and the live site.
