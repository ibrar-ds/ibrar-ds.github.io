# Architecture

```mermaid
flowchart LR
  A[Reviewed content] --> B[Schema validation] --> C[Next static build] --> D[out] --> E[GitHub Pages]
```

| Route | Responsibility |
| --- | --- |
| / | Profile, case studies, interactive demo, skills and contact |
| /projects/[slug]/ | Static case study per published project |
| /404.html | Unknown paths |
| /sitemap.xml | Published routes |
| /robots.txt | Sitemap discovery |

src/app composes routes from src/components and src/features. Views read approved src/content records. Pure src/lib functions never import views. Keep tests in tests and reviewed assets in public. Keep provenance outside the application.

Profile contains name, role and GitHub URL. Project has a unique lowercase slug, title, repository, summary and optional metrics. Metric pairs a label and value. Credential has title, issuer and optional year and proof. Demo pairs scores and binary labels. Reject unsafe paths and non-HTTPS external URLs. Omit missing optional fields.

Add each case study to the validated list consumed by generateStaticParams, metadata, the detail page and sitemap. If retiring the final study, remove the dynamic route folder in the same change to support empty export.

Target less than 250 KB compressed initial JS. Limit client code to navigation, theme and interactive controls. Defer the chart library.
