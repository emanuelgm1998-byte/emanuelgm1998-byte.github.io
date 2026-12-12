# Emanuel González — AWS Cloud & DevSecOps Portfolio

<p align="center">
  <a href="https://emanuelgm1998-byte.github.io/"><img src="https://img.shields.io/badge/live-emanuelgm1998--byte.github.io-d8b45a?style=flat-square" alt="Live portfolio"></a>
  <img src="https://img.shields.io/badge/AWS-Solutions%20Architecture-FF9900?style=flat-square&logo=amazonaws&logoColor=white" alt="AWS Solutions Architecture">
  <img src="https://img.shields.io/badge/Terraform-IaC-7B42BC?style=flat-square&logo=terraform&logoColor=white" alt="Terraform">
  <img src="https://img.shields.io/badge/DevSecOps-CI%2FCD-2E7D32?style=flat-square" alt="DevSecOps">
  <img src="https://img.shields.io/badge/GitHub%20Pages-live-222222?style=flat-square&logo=githubpages&logoColor=white" alt="GitHub Pages">
</p>

<p align="center">
  <strong>Live site:</strong> <a href="https://emanuelgm1998-byte.github.io/">emanuelgm1998-byte.github.io</a>
  &nbsp;·&nbsp;
  <strong>Profile:</strong> <a href="https://github.com/emanuelgm1998-byte">github.com/emanuelgm1998-byte</a>
  &nbsp;·&nbsp;
  <strong>Español:</strong> <a href="README.es.md">README.es.md</a>
</p>

![Portfolio preview](assets/preview.png)

## Overview

Static, bilingual (Spanish/English) portfolio for **AWS Solutions Architecture, Cloud Security and DevSecOps**. It presents the professional profile, the seven-project AWS Architecture Series, verified certifications, core expertise, education, complementary credentials and contact paths.

The site is built with plain **HTML, CSS and JavaScript**: no framework, no build step, no runtime dependencies and no tracking. Content is sourced from the profile repository and the project documentation, so this site can be read as a navigable index of the whole GitHub account.

## Live site

**https://emanuelgm1998-byte.github.io/**

| Item | Value |
| --- | --- |
| Hosting | GitHub Pages (legacy build from `main`, `/` root) |
| HTTPS | Enforced |
| Languages | Spanish (default) and English, persisted in `localStorage` |
| Analytics / cookies | None |
| Build output | Plain static files, deployed in about 20 seconds |

## Capabilities

- Bilingual ES/EN toggle with translated title, meta description and Open Graph tags.
- Responsive layout with mobile navigation, keyboard focus states and reduced-motion support.
- Dark starfield theme with gold and AWS-orange accents, official certification badges and skill icons.
- SEO: canonical URL, Open Graph/Twitter metadata, JSON-LD `Person`, semantic landmarks and inline SVG favicon.
- Custom bilingual `404.html` and `.nojekyll` so GitHub Pages serves the files directly.
- No third-party JavaScript, fonts or trackers.

## Project structure

```text
.
├── index.html          # Single-page portfolio (ES default, EN via data attributes)
├── styles.css          # Theme, layout, responsive rules, reduced motion
├── script.js           # Language toggle, mobile menu, scroll reveal, active nav
├── 404.html            # Bilingual not-found page
├── .nojekyll           # Serve files directly, without Jekyll processing
└── assets/
    ├── banner.png      # Social preview image (Open Graph)
    ├── preview.png     # README preview
    ├── certifications/ # AWS and CompTIA Credly badges
    └── icons/          # Six AWS-orange capability icons
```

## Run locally

Any static server works. For example:

```bash
python -m http.server 8080
# open http://localhost:8080
```

There is no install, build or environment configuration step.

## Deployment

1. Push to `main`.
2. GitHub Pages builds the site from the repository root.
3. Verify the deployment under **Settings → Pages** or with the Pages API.

The repository uses the legacy Pages build (`build_type: legacy`) with source `main` and path `/`. HTTPS is enforced. Secret scanning and push protection are enabled on this public repository.

## GitHub portfolio analysis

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
- Public site with secret scanning and push protection enabled, no secrets, no client data and no analytics.

## Profile and credentials (summary)

- **AWS Certified Developer – Associate** — [verify on Credly](https://www.credly.com/badges/c7b45e88-75bf-41cf-9637-da95e00c4543)
- **CompTIA Security+ ce** — [verify on Credly](https://www.credly.com/badges/896d0fff-96f8-4eb8-8428-bc3d9430b7ce)
- **Higher Technical Degree in Cloud Administration** — Instituto Profesional Providencia (IPP), Chile. Graduated with distinction, January 7, 2026.
- **Complementary credentials** — 14 The Linux Foundation course completions, 7 Cisco Networking Academy badges, 5 AWS Educate badges and ISC2 candidacy status. Course badges are training evidence, not professional certifications.

## Contact

- Live portfolio: **https://emanuelgm1998-byte.github.io/**
- LinkedIn: **https://www.linkedin.com/in/emanuel-gonzalez-michea/**
- GitHub: **https://github.com/emanuelgm1998-byte**
- Credly: **https://www.credly.com/users/emanuel-gonzalez.f52e9a04**

For project enquiries, the profile repository includes a copyable [project brief](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte/blob/main/PROJECT-BRIEF.md).

## Usage

© 2026 Emanuel González. Personal content, branding and certification assets are not licensed for reuse. The site source is published for transparency and technical evaluation; contact the author before reusing it.

_Last reviewed: December 2026._
