# Emanuel González — Portafolio Cloud

<p align="center">
  <strong>Arquitectura de Soluciones AWS · Seguridad Cloud · DevSecOps</strong><br>
  Portafolio estático y bilingüe publicado con GitHub Pages.
</p>

<p align="center">
  <a href="https://emanuelgm1998-byte.github.io/"><img src="https://img.shields.io/badge/en%20vivo-emanuelgm1998--byte.github.io-d8b45a?style=flat-square" alt="Portafolio en vivo"></a>
  <img src="https://img.shields.io/badge/AWS-Arquitectura%20de%20Soluciones-FF9900?style=flat-square&logo=amazonaws&logoColor=white" alt="Arquitectura de Soluciones AWS">
  <img src="https://img.shields.io/badge/Terraform-IaC-7B42BC?style=flat-square&logo=terraform&logoColor=white" alt="Terraform">
  <img src="https://img.shields.io/badge/DevSecOps-CI%2FCD-2E7D32?style=flat-square" alt="DevSecOps">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/GitHub%20Pages-en%20vivo-222222?style=flat-square&logo=githubpages&logoColor=white" alt="GitHub Pages">
</p>

<p align="center">
  <a href="https://emanuelgm1998-byte.github.io/"><strong>Sitio en vivo</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/emanuelgm1998-byte"><strong>Perfil de GitHub</strong></a>
  &nbsp;·&nbsp;
  <a href="README.md"><strong>Read in English</strong></a>
</p>

<p align="center">
  <img src="assets/preview.png" alt="Vista previa de escritorio de la página de inicio del portafolio" width="900">
  <br>
  <sub>Página de inicio a 1440 × 900.</sub>
</p>

## Descripción general

Portafolio personal de **arquitectura de soluciones AWS, seguridad cloud y DevSecOps**. Reúne el perfil profesional, la serie de siete proyectos de arquitectura AWS, certificaciones verificables, especialidades, formación, credenciales complementarias y vías de contacto en una experiencia bilingüe.

La implementación es deliberadamente simple: **HTML, CSS y JavaScript vanilla**, sin framework, gestor de paquetes, etapa de build, fuentes externas, scripts de terceros ni dependencias en tiempo de ejecución. El español es el idioma fuente; el inglés se aplica en tiempo de ejecución. El resultado es un sitio estático rápido, fácil de alojar, revisar y auditar.

## Sitio en vivo

**https://emanuelgm1998-byte.github.io/**

| Elemento | Detalle |
| --- | --- |
| Alojamiento | GitHub Pages — build legacy, rama `main`, raíz del repositorio |
| HTTPS | Forzado |
| Idiomas | Español (por defecto) e inglés; preferencia en `localStorage` (`eg-lang`) |
| Build | Ninguno; los archivos estáticos se publican tal cual |
| Analítica / cookies | Ninguna |
| Repositorio | [emanuelgm1998-byte.github.io](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte.github.io) |

## Qué incluye

### Contenido bilingüe desde una sola fuente

- Una sola URL sirve ambos idiomas; no hay páginas duplicadas `/es` y `/en`.
- El texto en español vive en el HTML; el inglés se entrega mediante atributos `data-en`. `data-en-href`, `data-en-aria-label`, `data-en-title` y `data-en-alt` cubren atributos traducidos.
- El selector actualiza `<html lang>`, el título del documento, la meta descripción y el título/descripción de Open Graph; luego persiste la elección.
- Una página, una hoja de estilos y una capa de comportamiento mantienen ambos idiomas sincronizados.

### Diseño responsive y accesibilidad

- Diseño fluido desde móvil hasta escritorio amplio, con breakpoints en 900 px y 640 px.
- Enlace de salto, foco visible, regiones semánticas, encabezados descriptivos y alternativas de imagen.
- Navegación móvil con `aria-expanded`, cierre al hacer clic fuera y con la tecla Escape.
- `prefers-reduced-motion` desactiva las animaciones de aparición y del campo de estrellas.
- Hoja de estilos de impresión que oculta navegación y capas decorativas para un PDF limpio.

### Metadatos para buscadores y redes sociales

- URL canónica, título descriptivo y meta descripción.
- Etiquetas Open Graph y Twitter Card con una imagen dedicada de 1200 × 630 (`assets/og.png`).
- JSON-LD `Person` con enlaces `sameAs` y dos entradas `hasCredential` (AWS y CompTIA).
- `robots.txt` y `sitemap.xml` para rastreadores.

### Entrega sin dependencias

- Sin frameworks, bundlers, transpiladores, gestores de paquetes ni fuentes externas.
- Fuentes del sistema, iconos SVG en línea e imágenes de certificación con carga diferida.
- Sin JavaScript de terceros, rastreadores, cookies ni recolección de datos en el cliente.
- Escaneo de secretos y protección de push activos en el repositorio público.

### Detalles operativos

- `404.html` bilingüe propio con enlaces al portafolio, LinkedIn y GitHub.
- `.nojekyll` asegura que GitHub Pages sirva los archivos directamente sin procesamiento Jekyll.
- Resaltado de la sección activa, control para volver arriba y apariciones sutiles al hacer scroll.
- Metadatos, activos y build de Pages verificados antes de cada publicación.

## Stack técnico

| Capa | Elección |
| --- | --- |
| Marcado | HTML5 semántico |
| Estilos | CSS3: propiedades personalizadas, Grid/Flexbox, `clamp()`, media queries, reglas de impresión |
| Comportamiento | JavaScript vanilla, IIFE, IntersectionObserver con respaldo de aparición |
| Metadatos | Open Graph, Twitter Cards, JSON-LD `Person` y `hasCredential` |
| Activos | Imágenes PNG sociales e insignias, iconos SVG en línea y favicon |
| Alojamiento | GitHub Pages (build legacy, `main` / raíz) |
| Herramientas | Ninguna — sin npm, bundler, transpilador ni dependencias en tiempo de ejecución |

Se admiten navegadores modernos. Las apariciones con IntersectionObserver incluyen un respaldo que muestra todo el contenido cuando la API no está disponible.

## Estructura del proyecto

```text
.
├── index.html          # Portafolio de una página (fuente en español, atributos data-en)
├── styles.css          # Tema, layout, responsive, impresión y movimiento reducido
├── script.js           # Idioma, menú móvil, apariciones, nav activa y volver arriba
├── 404.html            # Página no encontrada bilingüe
├── robots.txt          # Política para rastreadores y referencia al sitemap
├── sitemap.xml         # Sitemap de una página con fecha de modificación
├── .nojekyll           # Servir archivos directamente, sin procesamiento Jekyll
├── assets/
│   ├── og.png          # Vista previa Open Graph / Twitter (1200 × 630)
│   ├── banner.png      # Activo de marca ancho usado en metadatos del perfil
│   ├── preview.png     # Vista previa del README (1440 × 900)
│   ├── certifications/ # Insignias oficiales AWS y CompTIA (Credly)
│   └── icons/          # Seis iconos de capacidades en naranja AWS
├── README.md           # Documentación en inglés
└── README.es.md        # Documentación en español (este archivo)
```

## Ejecución local

```bash
git clone https://github.com/emanuelgm1998-byte/emanuelgm1998-byte.github.io.git
cd emanuelgm1998-byte.github.io
python -m http.server 8080
```

Abre <http://localhost:8080>. Cualquier servidor de archivos estáticos sirve; no hay instalación, build ni configuración de entorno. Se recomienda un servidor local para que los activos relativos y la preferencia de idioma se comporten como en producción.

## Despliegue y operación

1. Haz commit y push a `main`.
2. GitHub Pages reconstruye el sitio desde la raíz del repositorio.
3. Confirma el despliegue en **Settings → Pages** o con la API de Pages:

```bash
gh api repos/emanuelgm1998-byte/emanuelgm1998-byte.github.io/pages/builds/latest
```

El sitio usa el build legacy de Pages con origen `main` y ruta `/`, y HTTPS está forzado. No hay secretos de despliegue, variables de entorno ni workflows de CI; el repositorio publica archivos estáticos directamente.

## Actualización de contenido

- **El español es la fuente.** Edita el texto en español en `index.html` y agrega el valor `data-en` correspondiente para inglés. Usa `data-en-href`, `data-en-alt`, `data-en-title` o `data-en-aria-label` cuando el atributo traducido sea distinto.
- **Títulos y descripciones** viven en el objeto `META` de `script.js`; actualiza ambas entradas `es` y `en`, y el `<title>` y metas estáticos.
- **Datos del perfil** como certificaciones, estado de proyectos y enlaces de contacto deben mantenerse alineados con el repositorio de perfil y el perfil de Credly.
- **Vista previa social.** Mantén `assets/og.png` en 1200 × 630 y actualiza `og:image:alt` / `twitter:image:alt` si cambia el enfoque.
- **Sitemap.** Actualiza `<lastmod>` en `sitemap.xml` cuando cambie el contenido público.
- **Trabajo privado.** Mantén los repositorios privados fuera de enlaces públicos directos; descríbelos como demos guiadas bajo solicitud.

## Verificación de calidad

El sitio se valida localmente antes de cada publicación:

- Estructura HTML: etiquetas sin cerrar, IDs duplicados y anclas locales rotas.
- Chrome headless a 1440 × 900 y 390 × 844: sin desbordamiento horizontal ni errores de consola.
- Selector de idioma y persistencia, menú móvil, navegación activa y volver arriba.
- 404 bilingüe, salida a PDF de impresión y validación del JSON-LD.
- Dimensiones de la imagen Open Graph (1200 × 630) y estado del build de Pages.

No hay pipeline de CI automatizado; estas son verificaciones manuales de publicación.

## Contexto del portafolio

Este sitio es el punto de entrada público a una cuenta de GitHub con nueve repositorios: **siete proyectos de la Serie de Arquitectura AWS**, el repositorio de perfil y este sitio. Cuatro proyectos de la serie son públicos; tres son privados y se comparten como demos guiadas. Las etiquetas de entrega describen alcance, no preparación para producción.

El análisis consolidado de la cuenta se conserva abajo como apéndice. El [repositorio de perfil](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte) contiene el perfil profesional extendido y una ficha de proyecto copiable ([EN](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte/blob/main/PROJECT-BRIEF.md) · [ES](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte/blob/main/PROJECT-BRIEF.es.md)).

<details>
<summary><strong>Análisis completo del portafolio en GitHub</strong></summary>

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
- Sitio público con escaneo de secretos y protección de push activos; sin secretos, datos de clientes ni analítica.

</details>

## Credenciales

| Credencial | Emisor | Verificación |
| --- | --- | --- |
| AWS Certified Developer – Associate | Amazon Web Services Training and Certification | [Credly](https://www.credly.com/badges/c7b45e88-75bf-41cf-9637-da95e00c4543) |
| CompTIA Security+ ce | CompTIA | [Credly](https://www.credly.com/badges/896d0fff-96f8-4eb8-8428-bc3d9430b7ce) |
| Técnico de Nivel Superior en Administración Cloud | Instituto Profesional Providencia (IPP), Chile | Titulado con distinción, enero de 2026 |
| Credenciales complementarias | The Linux Foundation, Cisco Networking Academy, AWS Educate, ISC2 | 14 cursos de Linux Foundation, 7 insignias de Cisco, 5 insignias de AWS Educate, estatus de candidato ISC2 |

Las insignias de curso son evidencia de formación, no certificaciones profesionales. El perfil completo de credenciales está disponible en [Credly](https://www.credly.com/users/emanuel-gonzalez.f52e9a04).

## Contacto

| Canal | Enlace |
| --- | --- |
| Portafolio en vivo | [emanuelgm1998-byte.github.io](https://emanuelgm1998-byte.github.io/) |
| LinkedIn | [in/emanuel-gonzalez-michea](https://www.linkedin.com/in/emanuel-gonzalez-michea/) |
| GitHub | [emanuelgm1998-byte](https://github.com/emanuelgm1998-byte) |
| Credly | [emanuel-gonzalez.f52e9a04](https://www.credly.com/users/emanuel-gonzalez.f52e9a04) |
| Ficha de proyecto | [English](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte/blob/main/PROJECT-BRIEF.md) · [Español](https://github.com/emanuelgm1998-byte/emanuelgm1998-byte/blob/main/PROJECT-BRIEF.es.md) |

## Uso

© 2026 Emanuel González. El contenido personal, la marca, los textos y los activos de certificación no pueden reutilizarse sin permiso. El código del sitio se publica con fines de transparencia y evaluación técnica; contacta al autor antes de reutilizarlo.

_Última revisión: diciembre de 2026._
