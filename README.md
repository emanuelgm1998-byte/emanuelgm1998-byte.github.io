# Emanuel González — Cloud Portfolio

<p align="center">
  <strong>AWS Solutions Architecture · Cloud Security · DevSecOps</strong><br>
  Static, bilingual portfolio published with GitHub Pages.
</p>

<p align="center">
  <a href="https://emanuelgm1998-byte.github.io/"><img src="https://img.shields.io/badge/live-emanuelgm1998--byte.github.io-d8b45a?style=flat-square" alt="Live portfolio"></a>
  <img src="https://img.shields.io/badge/AWS-Solutions%20Architecture-FF9900?style=flat-square&logo=amazonaws&logoColor=white" alt="AWS Solutions Architecture">
  <img src="https://img.shields.io/badge/Terraform-IaC-7B42BC?style=flat-square&logo=terraform&logoColor=white" alt="Terraform">
  <img src="https://img.shields.io/badge/DevSecOps-CI%2FCD-2E7D32?style=flat-square" alt="DevSecOps">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/GitHub%20Pages-live-222222?style=flat-square&logo=githubpages&logoColor=white" alt="GitHub Pages">
</p>

<p align="center">
  <a href="https://emanuelgm1998-byte.github.io/"><strong>Live site</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/emanuelgm1998-byte"><strong>GitHub profile</strong></a>
  &nbsp;·&nbsp;
  <a href="README.es.md"><strong>Leer en español</strong></a>
</p>

<p align="center">
  <img src="assets/preview.png" alt="Desktop preview of the portfolio home page" width="900">
  <br>
  <sub>Home page at 1440 × 900.</sub>
</p>

## Overview

Personal portfolio for **AWS solutions architecture, cloud security and DevSecOps**. It presents the professional profile, the seven-project AWS Architecture Series, verified certifications, core expertise, education, complementary credentials and contact paths in one bilingual experience.

The implementation is intentionally lean: **HTML, CSS and vanilla JavaScript**, with no framework, package manager, build step, external fonts, third-party scripts or runtime dependencies. Spanish is the source language; English is applied at runtime. The result is a fast static site that is easy to host, review and audit.

## Live site

**https://emanuelgm1998-byte.github.io/**

| Item | Detail |
| --- | --- |
| Hosting | GitHub Pages — legacy build, `main` branch, repository root |
| HTTPS | Enforced |
| Languages | Spanish (default) and English; preference stored in `localStorage` (`eg-lang`) |
| Build | None; static files are published as-is |
| Analytics / cookies | None |
| Repository | [emanuelgm1998-byte.github.io](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte.github.io) |

## What it includes

### Bilingual content from one source

- A single URL serves both languages; there are no duplicated `/es` and `/en` pages.
- Spanish text lives in the HTML; English is supplied through `data-en` attributes. `data-en-href`, `data-en-aria-label`, `data-en-title` and `data-en-alt` cover translated attributes.
- The language toggle updates `<html lang>`, document title, meta description and Open Graph title/description, then persists the choice.
- One page, one stylesheet and one behavior layer keep both languages in sync.

### Responsive and accessibility-minded

- Fluid layout from mobile to wide desktop, with breakpoints at 900 px and 640 px.
- Skip link, visible focus styles, semantic landmarks, descriptive headings and image alternatives.
- Mobile navigation with `aria-expanded`, click-outside dismissal and Escape-to-close behavior.
- `prefers-reduced-motion` disables reveal and starfield motion.
- A print stylesheet hides navigation and decorative layers for clean PDF output.

### Search and social metadata

- Canonical URL, descriptive title and meta description.
- Open Graph and Twitter Card tags with a dedicated 1200 × 630 image (`assets/og.png`).
- JSON-LD `Person` profile with `sameAs` links and two `hasCredential` entries (AWS and CompTIA).
- `robots.txt` and `sitemap.xml` for crawlers.

### Zero-dependency delivery

- No frameworks, bundlers, transpilers, package managers or external fonts.
- System font stack, inline SVG icons and lazy-loaded certification images.
- No third-party JavaScript, trackers, cookies or client-side data collection.
- Secret scanning and push protection are enabled on the public repository.

### Operational details

- Custom bilingual `404.html` with links back to the portfolio, LinkedIn and GitHub.
- `.nojekyll` ensures GitHub Pages serves files directly without Jekyll processing.
- Active section highlighting, a back-to-top control and subtle scroll reveals.
- Metadata, assets and the Pages build are verified before each release.

## Tech stack

| Layer | Choice |
| --- | --- |
| Markup | Semantic HTML5 |
| Styling | CSS3: custom properties, Grid/Flexbox, `clamp()`, media queries, print rules |
| Behavior | Vanilla JavaScript, IIFE, IntersectionObserver with a reveal fallback |
| Metadata | Open Graph, Twitter Cards, JSON-LD `Person` and `hasCredential` |
| Assets | PNG social/badge images, inline SVG icons and favicon |
| Hosting | GitHub Pages (legacy build, `main` / root) |
| Tooling | None — no npm, bundler, transpiler or external runtime |

Modern evergreen browsers are supported. IntersectionObserver-driven reveals include a fallback that displays all content when the API is unavailable.

## Project structure

```text
.
├── index.html          # Single-page portfolio (Spanish source, English data attributes)
├── styles.css          # Theme, layout, responsive rules, print and reduced-motion styles
├── script.js           # Language toggle, mobile menu, reveals, active nav, back-to-top
├── 404.html            # Bilingual not-found page
├── robots.txt          # Crawler policy and sitemap reference
├── sitemap.xml         # Single-page sitemap with last-modified date
├── .nojekyll           # Serve files directly, without Jekyll processing
├── assets/
│   ├── og.png          # Open Graph / Twitter preview (1200 × 630)
│   ├── banner.png      # Wide brand asset used in profile metadata
│   ├── preview.png     # README preview (1440 × 900)
│   ├── certifications/ # AWS and CompTIA Credly badges
│   └── icons/          # Six capability icons in AWS orange
├── README.md           # English documentation (this file)
└── README.es.md        # Spanish documentation
```

## Run locally

```bash
git clone https://github.com/emanuelgm1998-byte/emanuelgm1998-byte.github.io.git
cd emanuelgm1998-byte.github.io
python -m http.server 8080
```

Open <http://localhost:8080>. Any static file server works; there is no install, build or environment configuration step. A local server is recommended so that relative assets and the language preference behave as they do in production.

## Deployment and operations

1. Commit and push to `main`.
2. GitHub Pages rebuilds the site from the repository root.
3. Confirm the deployment under **Settings → Pages** or with the Pages API:

```bash
gh api repos/emanuelgm1998-byte/emanuelgm1998-byte.github.io/pages/builds/latest
```

The site uses the legacy Pages build with source `main` and path `/`, and HTTPS is enforced. There are no deployment secrets, environment variables or CI workflows; the repository publishes static files directly.

## Updating content

- **Spanish is the source.** Edit the Spanish text in `index.html`, then add the matching `data-en` value for English. Use `data-en-href`, `data-en-alt`, `data-en-title` or `data-en-aria-label` when the translated attribute differs.
- **Titles and descriptions** live in the `META` object in `script.js`; update both `es` and `en` entries and the static `<title>` and meta tags.
- **Profile facts** such as certifications, project status and contact links should stay aligned with the profile repository and the Credly profile.
- **Social preview.** Keep `assets/og.png` at 1200 × 630 and update `og:image:alt` / `twitter:image:alt` if the positioning changes.
- **Sitemap.** Update `<lastmod>` in `sitemap.xml` when the public content changes.
- **Private work.** Keep private repositories out of direct public links; describe them as guided demos on request.

## Quality checks

The site is validated locally before each release:

- HTML structure: unclosed tags, duplicate IDs and dead local anchors.
- Headless Chrome at 1440 × 900 and 390 × 844: no horizontal overflow and no console errors.
- Language toggle and persistence, mobile menu, active navigation and back-to-top.
- Bilingual 404, print-to-PDF output and JSON-LD parsing.
- Open Graph image dimensions (1200 × 630) and Pages build status.

There is no automated CI pipeline; these are manual release checks.

## Portfolio context

This site is the public entry point to a nine-repository GitHub account: **seven AWS Architecture Series projects**, the profile repository and this site. Four series projects are public; three are private and shared as guided demos. Delivery labels describe scope, not production readiness.

The consolidated account analysis is kept below as an appendix. The [profile repository](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte) contains the long-form professional profile and a copyable project brief ([EN](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte/blob/main/PROJECT-BRIEF.md) · [ES](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte/blob/main/PROJECT-BRIEF.es.md)).

<details>
<summary><strong>Full GitHub portfolio analysis</strong></summary>

A consolidated view of every repository in the account, based on each repository's current documentation. Delivery labels describe scope, **not production readiness**.

### Account snapshot

| Metric | Value |
| --- | --- |
| Repositories | 9 (6 public, 3 private) |
| AWS Architecture Series | 7 projects, numbered 01/07 to 07/07 |
| Primary languages | Python, HCL (Terraform), TypeScript/React, HTML/CSS/JavaScript |
| Public profile and docs | 1 profile repository (EN/ES) |
| Live portfolio | 1 site repository (this one) |
| Account plan | GitHub Free |
| Two-factor authentication | Enabled |

### Repository map

| # | Repository | Access | Focus | Current delivery |
| --- | --- | --- | --- | --- |
| 01 | Secure Cloud Foundation | Private | Regional AWS baseline: segmented network, scoped delivery identities, audit controls | Infrastructure candidate; documented scanner findings and live-AWS acceptance remain |
| 02 | DevSecOps Platform | Private | Configuration-driven CI checks, reusable GitHub Actions and modular Terraform | Delivery candidate; hosted workflows, signing and live deployment await acceptance |
| 03 | Container Platform | Private | Amazon ECS Fargate runtime with private networking, immutable releases and scaling | Runtime candidate; live AWS acceptance remains open |
| 04 | [Serverless SaaS Architecture](https://github.com/emanuelgm1998-byte/aws-serverless-saas-platform) | Public | Tenant isolation, five stack contracts, diagrams and configuration contracts | Architecture package; Terraform resources, reference app and CLI pending |
| 05 | [Cloud Security & CSPM](https://github.com/emanuelgm1998-byte/aws-cloud-security-platform) | Public | Findings normalisation, control coverage and remediation simulation | Local engineering edition; live AWS unverified and cloud operations intentionally blocked |
| 06 | [Intelligent FinOps](https://github.com/emanuelgm1998-byte/aws-intelligent-finops) | Public | Terraform cost dimensions, financial scenarios and reviewable HCL proposals | Local development build; complete commercial specification and cloud runtime pending |
| 07 | [AI Business Automation](https://github.com/emanuelgm1998-byte/aws-ai-business-automation) | Public | Consent-aware sales workflow with human review and simulated delivery | Sales Kit preview v0.2; broader kits are outside this release |
| 08 | [Profile repository](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte) | Public | Professional profile, solution guide and copyable project brief | Maintained bilingual documentation |
| 09 | [Portfolio site](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte.github.io) | Public | Bilingual live portfolio and GitHub overview | Published; Pages build passing |

Private repositories are shared as guided demos on request. They are intentionally excluded from direct public links.

### Engineering patterns

| Area | Evidence across the account |
| --- | --- |
| Infrastructure as Code | Terraform and HCL foundations, modular stacks, profiles and shared roots; OpenTofu and CloudFormation listed as part of the toolchain |
| DevSecOps | Reusable GitHub Actions, Python CLIs, Checkov, Trivy, SBOMs, Sigstore and OpenSSF Scorecard practices |
| Cloud security | IAM least privilege, Zero Trust, CSPM, network segmentation, security by design and software supply-chain integrity |
| Cloud-native | Amazon ECS and EKS, Docker, KEDA, GitOps and OpenTelemetry |
| FinOps | Explainable cost estimates, scenario analysis and reviewable Terraform change proposals |
| Automation | Python, PowerShell, Bash, Node.js and n8n workflows |
| Documentation | READMEs in English and Spanish, architecture decisions, validation reports, security policies, implementation status and commercial briefs |
| Architecture communication | Editable diagrams, stack contracts, delivery labels and explicit acceptance evidence |

### Delivery maturity and limitations

- Delivery labels describe the current scope. They do not certify production readiness.
- Several projects document pending live-AWS deployment, hosted workflow execution or cloud integration.
- Some repositories retain unresolved scanner findings; each repository publishes its own validation notes.
- The projects are evaluated independently. Combining them requires agreed interfaces, shared identity, networking and resource ownership; this is not a pre-integrated production suite.
- Three projects are private and available as guided demos.
- This site is static and mirrors the profile repository; content updates are manual.

### Repository quality practices

- Security policies and validation documents in the project repositories.
- Commercial and privacy context documented separately from engineering evidence.
- Bilingual documentation for profiles, briefs and project entry points.
- Public site with secret scanning and push protection enabled; no secrets, client data or analytics.

</details>

## Credentials

| Credential | Issuer | Verification |
| --- | --- | --- |
| AWS Certified Developer – Associate | Amazon Web Services Training and Certification | [Credly](https://www.credly.com/badges/c7b45e88-75bf-41cf-9637-da95e00c4543) |
| CompTIA Security+ ce | CompTIA | [Credly](https://www.credly.com/badges/896d0fff-96f8-4eb8-8428-bc3d9430b7ce) |
| Higher Technical Degree in Cloud Administration | Instituto Profesional Providencia (IPP), Chile | Graduated with distinction, January 2026 |
| Complementary credentials | The Linux Foundation, Cisco Networking Academy, AWS Educate, ISC2 | 14 Linux Foundation courses, 7 Cisco badges, 5 AWS Educate badges, ISC2 candidate status |

Course badges are training evidence, not professional certifications. The full credential profile is available on [Credly](https://www.credly.com/users/emanuel-gonzalez.f52e9a04).

## Contact

| Channel | Link |
| --- | --- |
| Live portfolio | [emanuelgm1998-byte.github.io](https://emanuelgm1998-byte.github.io/) |
| LinkedIn | [in/emanuel-gonzalez-michea](https://www.linkedin.com/in/emanuel-gonzalez-michea/) |
| GitHub | [emanuelgm1998-byte](https://github.com/emanuelgm1998-byte) |
| Credly | [emanuel-gonzalez.f52e9a04](https://www.credly.com/users/emanuel-gonzalez.f52e9a04) |
| Project brief | [English](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte/blob/main/PROJECT-BRIEF.md) · [Español](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte/blob/main/PROJECT-BRIEF.es.md) |

## Usage

© 2026 Emanuel González. Personal content, branding, copy and certification assets may not be reused without permission. The site source is published for transparency and technical review; contact the author before reusing it.

_Last reviewed: December 2026._
