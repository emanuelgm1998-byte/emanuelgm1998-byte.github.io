# Griffin AWS — Independent cloud consulting

[View the site](https://emanuelgm1998-byte.github.io/) · [Leer en español](README.es.md)

Griffin AWS provides independent infrastructure reviews for teams deciding whether to approve an AWS change. Each review covers costs, permissions, risks, acceptance criteria and rollback steps.

The [sample decision brief](assets/reports/review-en.md) compares three Amazon ECS capacity options using illustrative figures. Open the [printable version](assets/reports/review-en.html) from the local site. Each of the seven architectures includes its validation status and technical documentation.

## AWS Architecture Series

| Project | Access | What you can evaluate |
| --- | --- | --- |
| [Serverless SaaS Architecture](https://github.com/emanuelgm1998-byte/aws-serverless-saas-platform) | Public | Tenant isolation design, diagrams and infrastructure contracts. Application implementation is pending. |
| [Cloud Security & CSPM](https://github.com/emanuelgm1998-byte/aws-cloud-security-platform) | Public | Finding prioritization, control coverage and simulated response in a custom local dashboard. |
| [Intelligent FinOps](https://github.com/emanuelgm1998-byte/aws-intelligent-finops) | Public | Cost estimates with explicit assumptions and proposed Terraform changes for review. |
| [AI Business Automation](https://github.com/emanuelgm1998-byte/aws-ai-business-automation) | Public | A local sales workflow with consent, human approval and simulated delivery in Sales Kit v0.2. |
| [Secure Cloud Foundation](https://github.com/emanuelgm1998-byte/aws-secure-cloud-foundation) | Public | Network segmentation, permissions and auditing for one AWS account and Region. |
| [DevSecOps Platform](https://github.com/emanuelgm1998-byte/aws-devsecops-platform) | Public | Continuous integration checks and reusable GitHub Actions workflows. |
| [Container Platform](https://github.com/emanuelgm1998-byte/aws-container-platform) | Public | Amazon ECS Fargate service configuration with private networking and release controls. |

## Profile and website

The [directory of all nine repositories](https://emanuelgm1998-byte.github.io/#repositories) includes the seven projects, the [engineering profile](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte) and the [Griffin AWS website source](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte.github.io).

## Education and certifications

Higher Technical Degree in Cloud Administration from Instituto Profesional Providencia (Chile), awarded with distinction.

- [AWS Certified Developer – Associate](https://www.credly.com/badges/c7b45e88-75bf-41cf-9637-da95e00c4543)
- [CompTIA Security+ ce](https://www.credly.com/badges/896d0fff-96f8-4eb8-8428-bc3d9430b7ce)
- [Credly profile and additional training](https://www.credly.com/users/emanuel-gonzalez.f52e9a04)

## Local preview and publishing

From the repository root, start the server with Python 3 and open [localhost:8080](http://127.0.0.1:8080/).

```bash
python -m http.server 8080 --bind 127.0.0.1
```

GitHub Pages serves the root of `main`. The site uses HTML, CSS and JavaScript without a build step. `index.html` contains both languages, `assets/projects/` holds diagrams and screenshots, and `assets/reports/` contains the sample reports. Inter and UnifrakturMaguntia are served locally.

## Contact

[emanuelgm1998@gmail.com](mailto:emanuelgm1998@gmail.com) is the only contact channel. You can open your email app or copy the address directly from the site.

## Usage

© 2026 Emanuel González. Personal content, branding, copy and certification assets may not be reused without permission. The site source is published for transparency and technical review. Contact the author before reusing it.
