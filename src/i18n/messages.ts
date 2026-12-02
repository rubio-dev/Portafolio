import type { Language } from './language.ts' // Supported language identifiers

// CONSTANTS
// Spanish copy is the source of truth; every other language must match its shape
const ES_MESSAGES = {
  meta: {
    description:
      'Portafolio y blog de Emilio Rubio — Ingeniería Informática: software, sistemas y restauración de hardware.',
    fallbackTitle: 'Emilio Rubio',
    routeTitles: {
      '/': 'Emilio Rubio — Perfil',
      '/experience': 'Emilio Rubio — Experiencia',
      '/projects': 'Emilio Rubio — Proyectos',
      '/blog': 'Emilio Rubio — Blog',
      '/skills': 'Emilio Rubio — Habilidades',
      '/utilities': 'Emilio Rubio — Utilidades',
      '/contact': 'Emilio Rubio — Contacto',
    } as Record<string, string>,
  },
  common: {
    skipToContent: 'Saltar al contenido principal',
    loading: 'Cargando…',
  },
  header: {
    tagline: 'Ingeniería Informática · Software, Sistemas y Tecnología',
    navigationLabel: 'Navegación principal',
    navigation: {
      '/': 'Perfil',
      '/experience': 'Experiencia',
      '/projects': 'Proyectos',
      '/blog': 'Blog',
      '/skills': 'Habilidades',
      '/utilities': 'Utilidades',
      '/contact': 'Contacto',
    } as Record<string, string>,
    languageLabel: 'Idioma',
    languageGroupLabel: 'Idioma del sitio',
    colorLabel: 'Color XMB',
    colorGroupLabel: 'Color de fondo XMB',
    colorButtonPrefix: 'Color',
    colorNames: {
      carbon: 'Carbón',
      emerald: 'Esmeralda',
      crimson: 'Carmesí',
      amber: 'Ámbar',
    } as Record<string, string>,
  },
  about: {
    title: 'Código, servidores y hardware.',
    paragraphs: [
      'Desarrollo de software, administración de sistemas y restauración de hardware clásico: tres disciplinas con un mismo punto de partida, entender cómo funciona cada pieza, del código al circuito.',
      'En software e infraestructura, la experiencia abarca el mantenimiento de aplicaciones web sobre LAMP, la modernización de sistemas empresariales con .NET, React y PostgreSQL, y la configuración de servidores Linux y Windows Server, contenedores y entornos en la nube.',
      'Lejos del teclado, el taller: reconstrucción, reparación y modificación de hardware y software en consolas clásicas e iPods.',
    ],
    summaryTitle: 'Resumen',
    highlights: [
      { label: 'Enfoque', value: 'Software, Sistemas y Hardware' },
      { label: 'Hardware', value: 'Restauración y modificaciones' },
    ],
    devicesTitle: 'Plataformas que restauro y modifico',
    workFilterLabel: 'Filtrar por tipo de trabajo',
    workFilters: { all: 'Todas', restore: 'Restauración', mod: 'Modificación' },
    workLabels: { restore: 'Restauro', mod: 'Modifico' },
  },
  experience: {
    title: 'Experiencia',
    description:
      'Experiencia práctica en modernización de aplicaciones empresariales y mantenimiento de sistemas web en producción.',
    stackLabel: 'Stack del proyecto',
    jobs: {
      automotive: {
        company: 'Taller Automotriz',
        role: 'Pasantía — Desarrollo de Software',
        start: 'Julio 2026',
        end: 'Diciembre 2026',
        summary:
          'Migración del sistema interno de gestión de un taller automotriz de .NET Framework a .NET, con una arquitectura desacoplada: API por un lado y frontend web por otro.',
        highlights: [
          'Componentes y lógica de negocio llevados de .NET Framework a .NET con C#.',
          'Pantallas y componentes del frontend construidos con React, TypeScript y Vite.',
          'Entorno de desarrollo local montado sobre Podman en modo rootless dentro de WSL2.',
          'Agentes de IA incorporados como apoyo dentro del flujo de desarrollo.',
        ],
      },
      customs: {
        company: 'Agente Aduanal',
        role: 'Pasantía — Desarrollo Web',
        start: 'Agosto 2025',
        end: 'Noviembre 2025',
        summary:
          'Desarrollo y mantenimiento de aplicaciones web internas de una agencia aduanal sobre un stack LAMP.',
        highlights: [
          'Funcionalidades de backend en PHP y MySQL, de su desarrollo a su mantenimiento.',
          'Despliegue y configuración de servicios en servidores Linux con Apache.',
          'Corrección de errores y mejoras sobre sistemas en producción.',
        ],
      },
    },
  },
  blog: {
    title: 'Blog',
    description:
      'Proyectos propios, restauraciones de consolas y notas técnicas.',
    postCountOne: 'publicación',
    postCountOther: 'publicaciones',
    filterLabel: 'Filtrar por categoría',
    topics: {
      all: 'Todas',
      Software: 'Software',
      Sistemas: 'Sistemas',
      'Hardware y Mods': 'Hardware y Mods',
    } as Record<string, string>,
    readingTime: 'min de lectura',
    readMore: 'Leer artículo ->',
    emptyTopic: 'Todavía no hay publicaciones en esta categoría.',
    emptyBlog: 'Todavía no hay publicaciones.',
    notFoundTitle: 'Publicación no encontrada',
    notFoundText: 'El artículo que buscas no existe o fue movido.',
    backToBlog: '<- Volver al Blog',
    onlyAvailableIn: {
      es: 'Disponible solo en español',
      en: 'Disponible solo en inglés',
    } as Record<Language, string>,
  },
  projects: {
    title: 'Proyectos',
    description: 'Proyectos propios de software, sistemas y hardware.',
    empty: 'Todavía no hay proyectos publicados.',
  },
  skills: {
    title: 'Habilidades',
    description:
      'Tecnologías aplicadas en proyectos reales y herramientas conocidas a nivel general.',
    practicalTitle: 'Manejo Práctico',
    generalTitle: 'Conocimiento General',
    hint: 'Toca cualquier tarjeta para ver qué es cada tecnología.',
    closeDetails: 'Cerrar',
  },
  utilities: {
    title: 'Utilidades',
    description: 'Enlaces a herramientas, recursos y sitios útiles.',
    empty: 'Todavía no hay enlaces.',
    opensInNewTab: '(se abre en una pestaña nueva)',
  },
  contact: {
    title: 'Contacto',
    description:
      'Para oportunidades, colaboraciones, consultas técnicas o platicar sobre hardware clásico.',
    emailLabel: 'Correo Electrónico',
    copyEmail: 'Copiar correo',
    emailCopied: 'Correo copiado',
    viewRepositories: 'Ver repositorios ->',
  },
}

const EN_MESSAGES: Messages = {
  meta: {
    description:
      'Portfolio and blog of Emilio Rubio — Computer Engineering: software, systems, and hardware restoration.',
    fallbackTitle: 'Emilio Rubio',
    routeTitles: {
      '/': 'Emilio Rubio — Profile',
      '/experience': 'Emilio Rubio — Experience',
      '/projects': 'Emilio Rubio — Projects',
      '/blog': 'Emilio Rubio — Blog',
      '/skills': 'Emilio Rubio — Skills',
      '/utilities': 'Emilio Rubio — Utilities',
      '/contact': 'Emilio Rubio — Contact',
    },
  },
  common: {
    skipToContent: 'Skip to main content',
    loading: 'Loading…',
  },
  header: {
    tagline: 'Computer Engineering · Software, Systems, and Technology',
    navigationLabel: 'Main navigation',
    navigation: {
      '/': 'Profile',
      '/experience': 'Experience',
      '/projects': 'Projects',
      '/blog': 'Blog',
      '/skills': 'Skills',
      '/utilities': 'Utilities',
      '/contact': 'Contact',
    },
    languageLabel: 'Language',
    languageGroupLabel: 'Site language',
    colorLabel: 'XMB color',
    colorGroupLabel: 'XMB background color',
    colorButtonPrefix: 'Color',
    colorNames: {
      carbon: 'Carbon',
      emerald: 'Emerald',
      crimson: 'Crimson',
      amber: 'Amber',
    },
  },
  about: {
    title: 'Code, servers, and hardware.',
    paragraphs: [
      'Software development, systems administration, and classic hardware restoration: three disciplines that share one starting point, understanding how every piece works, from code to circuit.',
      'On the software and infrastructure side, that means maintaining web applications on LAMP, modernizing business systems with .NET, React, and PostgreSQL, and configuring Linux and Windows Server machines, containers, and cloud environments.',
      'Away from the keyboard, the workbench: rebuilding, repairing, and modding the hardware and software of classic consoles and iPods.',
    ],
    summaryTitle: 'Summary',
    highlights: [
      { label: 'Focus', value: 'Software, Systems, and Hardware' },
      { label: 'Hardware', value: 'Restoration and mods' },
    ],
    devicesTitle: 'Platforms I restore and mod',
    workFilterLabel: 'Filter by type of work',
    workFilters: { all: 'All', restore: 'Restoration', mod: 'Modding' },
    workLabels: { restore: 'Restore', mod: 'Mod' },
  },
  experience: {
    title: 'Experience',
    description:
      'Hands-on experience modernizing business applications and maintaining web systems in production.',
    stackLabel: 'Project stack',
    jobs: {
      automotive: {
        company: 'Auto Repair Shop',
        role: 'Internship — Software Development',
        start: 'July 2026',
        end: 'December 2026',
        summary:
          "Migration of an auto repair shop's internal management system from .NET Framework to .NET, with a decoupled architecture: a standalone API and a separate web frontend.",
        highlights: [
          'Components and business logic ported from .NET Framework to .NET with C#.',
          'Frontend screens and components built with React, TypeScript, and Vite.',
          'Local development environment running on rootless Podman inside WSL2.',
          'AI agents brought into the development workflow as a support tool.',
        ],
      },
      customs: {
        company: 'Customs Brokerage',
        role: 'Internship — Web Development',
        start: 'August 2025',
        end: 'November 2025',
        summary: 'Development and maintenance of internal web applications for a customs brokerage on a LAMP stack.',
        highlights: [
          'Backend features in PHP and MySQL, from first build to ongoing maintenance.',
          'Deployment and configuration of services on Linux servers running Apache.',
          'Bug fixes and improvements on production systems.',
        ],
      },
    },
  },
  blog: {
    title: 'Blog',
    description:
      'Personal projects, console restorations, and technical notes.',
    postCountOne: 'post',
    postCountOther: 'posts',
    filterLabel: 'Filter by category',
    topics: {
      all: 'All',
      Software: 'Software',
      Sistemas: 'Systems',
      'Hardware y Mods': 'Hardware & Mods',
    },
    readingTime: 'min read',
    readMore: 'Read article ->',
    emptyTopic: 'There are no posts in this category yet.',
    emptyBlog: 'No posts yet.',
    notFoundTitle: 'Post not found',
    notFoundText: 'The article you are looking for does not exist or was moved.',
    backToBlog: '<- Back to Blog',
    onlyAvailableIn: {
      es: 'Only available in Spanish',
      en: 'Only available in English',
    },
  },
  projects: {
    title: 'Projects',
    description: 'Personal software, systems, and hardware projects.',
    empty: 'No projects published yet.',
  },
  skills: {
    title: 'Skills',
    description:
      'Technologies applied in real projects and tools known at a general level.',
    practicalTitle: 'Hands-on',
    generalTitle: 'General Knowledge',
    hint: 'Tap any card to see what each technology is.',
    closeDetails: 'Close',
  },
  utilities: {
    title: 'Utilities',
    description: 'Links to useful tools, resources, and sites.',
    empty: 'No links yet.',
    opensInNewTab: '(opens in a new tab)',
  },
  contact: {
    title: 'Contact',
    description:
      'For opportunities, collaborations, technical questions, or a chat about classic hardware.',
    emailLabel: 'Email',
    copyEmail: 'Copy email',
    emailCopied: 'Email copied',
    viewRepositories: 'View repositories ->',
  },
}

export const MESSAGES: Record<Language, Messages> = {
  es: ES_MESSAGES,
  en: EN_MESSAGES,
}

// TYPES
export type Messages = typeof ES_MESSAGES
