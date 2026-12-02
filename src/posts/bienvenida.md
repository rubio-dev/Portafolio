---
title: Bienvenido a mi bitácora técnica
date: 2026-12-01
topic: Software
summary: Cómo está armado este blog en Markdown y qué tipo de notas técnicas, proyectos y restauraciones de hardware voy a documentar aquí.
---

Este sitio nace como un espacio propio para reunir lo que hago en desarrollo de software, administración de sistemas y restauración de consolas clásicas e iPods.

## Qué encontrarás aquí

- **Software:** notas sobre arquitectura, herramientas de terminal y proyectos propios.
- **Sistemas:** servidores Linux, SSH, contenedores con Podman y flujos reproducibles.
- **Hardware y Mods:** bitácoras de reparación, limpieza y modificaciones de software y hardware en consolas e iPods.

## Cómo agregar una publicación nueva

Cada artículo vive como un archivo `.md` dentro de `src/posts/`. Solo hace falta incluir el encabezado de metadatos al inicio del archivo:

```markdown
---
title: Título del artículo
date: 2026-12-02
topic: Hardware y Mods
summary: Resumen corto que aparece en la lista del blog.
---
```

Vite detecta los archivos automáticamente al compilar, sin necesidad de base de datos ni backend adicional.
