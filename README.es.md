# Emanuel González — Portafolio AWS Cloud & DevSecOps

<p align="center">
  <a href="https://emanuelgm1998-byte.github.io/"><img src="https://img.shields.io/badge/en%20vivo-emanuelgm1998--byte.github.io-d8b45a?style=flat-square" alt="Portafolio en vivo"></a>
  <img src="https://img.shields.io/badge/AWS-Arquitectura%20de%20Soluciones-FF9900?style=flat-square&logo=amazonaws&logoColor=white" alt="Arquitectura de Soluciones AWS">
  <img src="https://img.shields.io/badge/Terraform-IaC-7B42BC?style=flat-square&logo=terraform&logoColor=white" alt="Terraform">
  <img src="https://img.shields.io/badge/DevSecOps-CI%2FCD-2E7D32?style=flat-square" alt="DevSecOps">
  <img src="https://img.shields.io/badge/GitHub%20Pages-en%20vivo-222222?style=flat-square&logo=githubpages&logoColor=white" alt="GitHub Pages">
</p>

<p align="center">
  <strong>Sitio en vivo:</strong> <a href="https://emanuelgm1998-byte.github.io/">emanuelgm1998-byte.github.io</a>
  &nbsp;·&nbsp;
  <strong>Perfil:</strong> <a href="https://github.com/emanuelgm1998-byte">github.com/emanuelgm1998-byte</a>
  &nbsp;·&nbsp;
  <strong>English:</strong> <a href="README.md">README.md</a>
</p>

![Vista previa del portafolio](assets/preview.png)

## Descripción general

Portafolio estático y bilingüe (español/inglés) de **Arquitectura de Soluciones AWS, Seguridad Cloud y DevSecOps**. Presenta el perfil profesional, la serie de siete proyectos de arquitectura AWS, certificaciones verificables, especialidades, formación, credenciales complementarias y vías de contacto.

El sitio está construido con **HTML, CSS y JavaScript** sin framework, sin etapa de build, sin dependencias en tiempo de ejecución y sin rastreo. El contenido proviene del repositorio de perfil y de la documentación de cada proyecto, por lo que el sitio funciona como un índice navegable de toda la cuenta de GitHub.

## Sitio en vivo

**https://emanuelgm1998-byte.github.io/**

| Elemento | Valor |
| --- | --- |
| Hosting | GitHub Pages (build legacy desde `main`, raíz `/`) |
| HTTPS | Forzado |
| Idiomas | Español (por defecto) e inglés, persistido en `localStorage` |
| Analítica / cookies | Ninguna |
| Salida | Archivos estáticos, desplegados en unos 20 segundos |

## Capacidades

- Selector ES/EN con título, meta descripción y etiquetas Open Graph traducidos.
- Diseño responsive, navegación móvil, foco visible por teclado y soporte de movimiento reducido.
- Tema oscuro con campo de estrellas, acentos dorados y naranja AWS, insignias oficiales e iconos de especialidad.
- SEO: URL canónica, metadatos Open Graph/Twitter, JSON-LD `Person`, secciones semánticas y favicon SVG en línea.
- `404.html` bilingüe propio y `.nojekyll` para que GitHub Pages sirva los archivos directamente.
- Sin JavaScript, fuentes ni rastreadores de terceros.

## Estructura del proyecto

```text
.
├── index.html          # Portafolio de una página (ES por defecto, EN vía atributos)
├── styles.css          # Tema, layout, reglas responsive, movimiento reducido
├── script.js           # Selector de idioma, menú móvil, reveal al scroll, nav activa
├── 404.html            # Página no encontrada bilingüe
├── .nojekyll           # Servir archivos directamente, sin procesamiento Jekyll
└── assets/
    ├── banner.png      # Imagen de vista previa social (Open Graph)
    ├── preview.png     # Vista previa del README
    ├── certifications/ # Insignias oficiales AWS y CompTIA (Credly)
    └── icons/          # Seis iconos de capacidades en naranja AWS
```

## Ejecutar localmente

Cualquier servidor estático sirve. Por ejemplo:

```bash
python -m http.server 8080
# abrir http://localhost:8080
```

No hay instalación, build ni configuración de entorno.

## Despliegue

1. Hacer push a `main`.
2. GitHub Pages construye el sitio desde la raíz del repositorio.
3. Verificar el despliegue en **Settings → Pages** o mediante la API de Pages.

El repositorio usa el build legacy (`build_type: legacy`) con origen `main` y ruta `/`. HTTPS está forzado. El escaneo de secretos y la protección de push están activos en este repositorio público.

## Análisis del portafolio en GitHub

Vista consolidada de todos los repositorios de la cuenta, según la documentación actual de cada uno. Las etiquetas de entrega describen alcance, **no preparación para producción**.

### Resumen de la cuenta

| Métrica | Valor |
| --- | --- |
| Repositorios | 9 (6 públicos, 3 privados) |
| Serie de Arquitectura AWS | 7 proyectos, numerados 01/07 a 07/07 |
| Lenguajes principales | Python, HCL (Terraform), TypeScript/React, HTML/CSS/JavaScript |
| Perfil y documentación pública | 1 repositorio de perfil (EN/ES) |
| Portafolio en vivo | 1 repositorio del sitio (este) |
| Plan de la cuenta | GitHub Free |
| Autenticación en dos pasos | Activada |

### Mapa de repositorios

| # | Repositorio | Acceso | Enfoque | Entrega actual |
| --- | --- | --- | --- | --- |
| 01 | Secure Cloud Foundation | Privado | Base regional AWS: red segmentada, identidades de entrega acotadas, controles de auditoría | Candidato de infraestructura; quedan hallazgos documentados y aceptación en AWS real |
| 02 | DevSecOps Platform | Privado | Verificaciones CI por configuración, GitHub Actions reutilizables y Terraform modular | Candidato de entrega; workflows alojados, firma y despliegue real pendientes |
| 03 | Container Platform | Privado | Runtime Amazon ECS Fargate con red privada, releases inmutables y escalado | Candidato de ejecución; aceptación en AWS real pendiente |
| 04 | [Serverless SaaS Architecture](https://github.com/emanuelgm1998-byte/aws-serverless-saas-platform) | Público | Aislamiento de tenants, cinco contratos de stack, diagramas y contratos de configuración | Paquete de arquitectura; recursos Terraform, aplicación de referencia y CLI pendientes |
| 05 | [Cloud Security & CSPM](https://github.com/emanuelgm1998-byte/aws-cloud-security-platform) | Público | Normalización de hallazgos, cobertura de controles y simulación de remediación | Edición local de ingeniería; AWS real no verificado y operaciones cloud bloqueadas a propósito |
| 06 | [Intelligent FinOps](https://github.com/emanuelgm1998-byte/aws-intelligent-finops) | Público | Dimensiones de costo en Terraform, escenarios financieros y propuestas HCL revisables | Versión local de desarrollo; especificación comercial y runtime cloud pendientes |
| 07 | [AI Business Automation](https://github.com/emanuelgm1998-byte/aws-ai-business-automation) | Público | Flujo de ventas con consentimiento, revisión humana y entrega simulada | Sales Kit v0.2 preliminar; kits adicionales fuera de este alcance |
| 08 | [Repositorio de perfil](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte) | Público | Perfil profesional, guía de soluciones y ficha de proyecto copiable | Documentación bilingüe mantenida |
| 09 | [Sitio del portafolio](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte.github.io) | Público | Portafolio bilingüe en vivo y análisis de GitHub | Publicado; build de Pages correcto |

Los repositorios privados se comparten como demos guiadas bajo solicitud. Se excluyen deliberadamente de los enlaces públicos directos.

### Patrones de ingeniería

| Área | Evidencia en la cuenta |
| --- | --- |
| Infraestructura como Código | Bases Terraform y HCL, stacks modulares, perfiles y raíces compartidas; OpenTofu y CloudFormation como parte del stack |
| DevSecOps | GitHub Actions reutilizables, CLI en Python, Checkov, Trivy, SBOMs, Sigstore y prácticas de OpenSSF Scorecard |
| Seguridad cloud | IAM de mínimo privilegio, Zero Trust, CSPM, segmentación de red, security by design e integridad de la cadena de suministro |
| Cloud-native | Amazon ECS y EKS, Docker, KEDA, GitOps y OpenTelemetry |
| FinOps | Estimaciones de costo explicables, análisis de escenarios y propuestas de cambio Terraform revisables |
| Automatización | Python, PowerShell, Bash, Node.js y flujos con n8n |
| Documentación | READMEs en inglés y español, decisiones de arquitectura, informes de validación, políticas de seguridad, estado de implementación y briefs comerciales |
| Comunicación de arquitectura | Diagramas editables, contratos de stack, etiquetas de entrega y evidencia de aceptación explícita |

### Madurez de entrega y limitaciones

- Las etiquetas de entrega describen el alcance actual; no certifican preparación para producción.
- Varios proyectos documentan despliegue pendiente en AWS real, ejecución de workflows alojados o integración cloud.
- Algunos repositorios conservan hallazgos de escáner sin resolver; cada repositorio publica sus propias notas de validación.
- Los proyectos se evalúan de forma independiente. Combinarlos exige acordar interfaces, identidad compartida, red y propiedad de recursos; no es una suite integrada lista para producción.
- Tres proyectos son privados y se ofrecen como demos guiadas.
- Este sitio es estático y replica el repositorio de perfil; las actualizaciones de contenido son manuales.

### Prácticas de calidad del repositorio

- Políticas de seguridad y documentos de validación en los repositorios de proyecto.
- Contexto comercial y de privacidad documentado por separado de la evidencia de ingeniería.
- Documentación bilingüe para perfiles, fichas y puntos de entrada de cada proyecto.
- Sitio público con escaneo de secretos y protección de push activos, sin secretos, datos de clientes ni analítica.

## Perfil y credenciales (resumen)

- **AWS Certified Developer – Associate** — [verificar en Credly](https://www.credly.com/badges/c7b45e88-75bf-41cf-9637-da95e00c4543)
- **CompTIA Security+ ce** — [verificar en Credly](https://www.credly.com/badges/896d0fff-96f8-4eb8-8428-bc3d9430b7ce)
- **Técnico de Nivel Superior en Administración Cloud** — Instituto Profesional Providencia (IPP), Chile. Titulado con distinción, 7 de enero de 2026.
- **Credenciales complementarias** — 14 cursos completados de The Linux Foundation, 7 insignias de Cisco Networking Academy, 5 insignias de AWS Educate y estatus de candidato ISC2. Las insignias de curso son evidencia de formación, no certificaciones profesionales.

## Contacto

- Portafolio en vivo: **https://emanuelgm1998-byte.github.io/**
- LinkedIn: **https://www.linkedin.com/in/emanuel-gonzalez-michea/**
- GitHub: **https://github.com/emanuelgm1998-byte**
- Credly: **https://www.credly.com/users/emanuel-gonzalez.f52e9a04**

Para consultas de proyecto, el repositorio de perfil incluye una [ficha de proyecto](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte/blob/main/PROJECT-BRIEF.es.md) copiable.

## Uso

© 2026 Emanuel González. El contenido personal, la marca y los activos de certificación no están licenciados para reutilización. El código del sitio se publica con fines de transparencia y evaluación técnica; contacta al autor antes de reutilizarlo.

_Última revisión: diciembre de 2026._
