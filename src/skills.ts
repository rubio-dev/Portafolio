import type { LocalizedText } from './i18n/language.ts' // Text written in every supported language

// CONSTANTS
export const PRACTICAL_SKILLS: SkillItem[] = [
  {
    name: 'C#',
    image: '/tech/csharp.svg',
    color: '#A179DC',
    description: {
      es: 'Lenguaje de Microsoft, tipado y orientado a objetos; es la base para crear aplicaciones y APIs sobre .NET.',
      en: "Microsoft's statically typed, object-oriented language and the main way to build applications and APIs on .NET.",
    },
  },
  {
    name: '.NET',
    image: '/tech/dotnet.svg',
    color: '#8A6CF0',
    description: {
      es: 'Plataforma de Microsoft, multiplataforma y de código abierto, para construir APIs, aplicaciones web y servicios con C#.',
      en: "Microsoft's open-source, cross-platform framework for building APIs, web apps, and services with C#.",
    },
  },
  {
    name: 'PHP',
    image: '/tech/php.svg',
    color: '#8892BF',
    description: {
      es: 'Lenguaje que se ejecuta en el servidor para generar páginas web dinámicas; impulsa buena parte de internet.',
      en: 'Server-side language for generating dynamic web pages; it powers a large share of the web.',
    },
  },
  {
    name: 'SQL Server',
    image: '/tech/sqlserver.svg',
    color: '#E2453C',
    description: {
      es: 'Sistema de base de datos relacional de Microsoft, consultado con SQL y común en entornos empresariales.',
      en: "Microsoft's relational database system, queried with SQL and common in enterprise environments.",
    },
  },
  {
    name: { es: 'Servidores Linux', en: 'Linux Servers' },
    image: '/tech/linux.svg',
    color: '#FCC624',
    description: {
      es: 'Instalación, configuración y mantenimiento de servidores con Linux, el sistema más usado en servidores.',
      en: 'Installing, configuring, and maintaining Linux, the most widely used server operating system.',
    },
  },
  {
    name: 'SSH',
    image: '/tech/ssh.svg',
    description: {
      es: 'Protocolo cifrado para conectarse a servidores remotos y administrarlos de forma segura desde la terminal.',
      en: 'Encrypted protocol for connecting to remote servers and managing them securely from the terminal.',
    },
  },
  {
    name: 'Apache',
    image: '/tech/apache.svg',
    color: '#E8453C',
    description: {
      es: 'Servidor web HTTP de código abierto que entrega sitios y aplicaciones a los navegadores.',
      en: 'Open-source HTTP web server that delivers sites and applications to browsers.',
    },
  },
  {
    name: 'Windows Server',
    image: '/tech/windows.svg',
    color: '#3AA0F0',
    description: {
      es: 'Sistema operativo de Microsoft para servidores: usuarios, redes, servicios y aplicaciones empresariales.',
      en: "Microsoft's server operating system for users, networks, services, and business applications.",
    },
  },
  {
    name: { es: 'Cómputo en la Nube', en: 'Cloud Computing' },
    image: '/tech/cloud.svg',
    description: {
      es: 'Servidores, almacenamiento y servicios rentados a un proveedor bajo demanda, en lugar de hardware propio.',
      en: 'Servers, storage, and services rented from a provider on demand instead of owning the hardware.',
    },
  },
  {
    name: 'Podman',
    image: '/tech/podman.svg',
    color: '#B15BD0',
    description: {
      es: 'Motor de contenedores compatible con Docker que funciona sin daemon y sin privilegios de root.',
      en: 'Docker-compatible container engine that runs without a daemon and without root privileges.',
    },
  },
  {
    name: 'Docker',
    image: '/tech/docker.svg',
    color: '#2496ED',
    description: {
      es: 'Plataforma que empaqueta una aplicación con sus dependencias en contenedores que corren igual en cualquier equipo.',
      en: 'Platform that packages an application and its dependencies into containers that run the same anywhere.',
    },
  },
  {
    name: 'WSL2',
    image: '/tech/wsl.svg',
    description: {
      es: 'Subsistema de Windows para Linux: ejecuta un kernel Linux real dentro de Windows, sin máquina virtual aparte.',
      en: 'Windows Subsystem for Linux: runs a real Linux kernel inside Windows, with no separate virtual machine.',
    },
  },
  {
    name: 'Git',
    image: '/tech/git.svg',
    color: '#F05032',
    description: {
      es: 'Sistema de control de versiones que registra cada cambio del código y permite trabajar en ramas.',
      en: 'Version control system that records every change to the code and supports working in branches.',
    },
  },
  {
    name: 'pnpm',
    image: '/tech/pnpm.svg',
    color: '#F69220',
    description: {
      es: 'Gestor de paquetes para Node.js, rápido y eficiente en disco gracias a un almacén compartido de dependencias.',
      en: 'Fast, disk-efficient package manager for Node.js built around a shared dependency store.',
    },
  },
  {
    name: 'GitHub Actions',
    image: '/tech/githubactions.svg',
    color: '#2088FF',
    description: {
      es: 'Servicio de GitHub que automatiza pruebas, compilaciones y despliegues (CI/CD) con cada cambio.',
      en: "GitHub's service for automating tests, builds, and deployments (CI/CD) on every change.",
    },
  },
  {
    name: { es: 'Agentes de IA', en: 'AI Agents' },
    image: '/tech/ai-agents.svg',
    description: {
      es: 'Asistentes basados en modelos de lenguaje que ayudan a escribir, revisar y automatizar tareas de desarrollo.',
      en: 'Assistants powered by language models that help write, review, and automate development tasks.',
    },
  },
]

export const GENERAL_SKILLS: SkillItem[] = [
  {
    name: 'Node.js',
    image: '/tech/nodejs.svg',
    color: '#5FA04E',
    description: {
      es: 'Entorno que ejecuta JavaScript fuera del navegador; se usa para servidores, APIs y herramientas de terminal.',
      en: 'Runtime that executes JavaScript outside the browser, used for servers, APIs, and command-line tools.',
    },
  },
  {
    name: 'NestJS',
    image: '/tech/nestjs.svg',
    color: '#E0234E',
    description: {
      es: 'Framework de backend para Node.js con TypeScript, organizado en módulos y con inyección de dependencias.',
      en: 'Backend framework for Node.js and TypeScript, organized into modules with dependency injection.',
    },
  },
  {
    name: 'Fastify',
    image: '/tech/fastify.svg',
    description: {
      es: 'Framework web para Node.js enfocado en la velocidad y en un consumo mínimo de recursos.',
      en: 'Web framework for Node.js focused on speed and minimal overhead.',
    },
  },
  {
    name: 'Drizzle ORM',
    image: '/tech/drizzle.svg',
    color: '#C5F74F',
    description: {
      es: 'ORM para TypeScript que escribe consultas SQL con tipos verificados al compilar.',
      en: 'TypeScript ORM for writing SQL queries that are type-checked at compile time.',
    },
  },
  {
    name: 'Go',
    image: '/tech/go.svg',
    color: '#00ADD8',
    description: {
      es: 'Lenguaje compilado de Google, simple y con concurrencia integrada; muy usado en servicios de red e infraestructura.',
      en: "Google's simple compiled language with built-in concurrency, widely used for network services and infrastructure.",
    },
  },
  {
    name: 'Rust',
    image: '/tech/rust.svg',
    description: {
      es: 'Lenguaje de sistemas tan rápido como C que garantiza seguridad de memoria sin recolector de basura.',
      en: 'Systems language as fast as C that guarantees memory safety without a garbage collector.',
    },
  },
  {
    name: 'React',
    image: '/tech/react.svg',
    color: '#61DAFB',
    description: {
      es: 'Biblioteca de JavaScript para construir interfaces web a partir de componentes reutilizables.',
      en: 'JavaScript library for building web interfaces out of reusable components.',
    },
  },
  {
    name: 'React Native',
    image: '/tech/react.svg',
    color: '#61DAFB',
    description: {
      es: 'Framework para crear apps móviles nativas de iOS y Android usando React.',
      en: 'Framework for building native iOS and Android apps with React.',
    },
  },
  {
    name: 'Expo',
    image: '/tech/expo.svg',
    description: {
      es: 'Herramientas y servicios que simplifican crear, probar y publicar apps con React Native.',
      en: 'Tools and services that simplify building, testing, and shipping React Native apps.',
    },
  },
  {
    name: 'JavaScript',
    image: '/tech/javascript.svg',
    color: '#F7DF1E',
    description: {
      es: 'El lenguaje de los navegadores: da interactividad a las páginas y también corre en el servidor.',
      en: 'The language of the browser: it makes pages interactive and also runs on the server.',
    },
  },
  {
    name: 'TypeScript',
    image: '/tech/typescript.svg',
    color: '#4A90E2',
    description: {
      es: 'JavaScript con tipos estáticos: detecta errores antes de ejecutar el código.',
      en: 'JavaScript with static types that catch errors before the code runs.',
    },
  },
  {
    name: 'Vite',
    image: '/tech/vite.svg',
    color: '#8B92FF',
    description: {
      es: 'Herramienta de desarrollo frontend con servidor instantáneo y empaquetado optimizado para producción.',
      en: 'Frontend build tool with an instant dev server and optimized production bundles.',
    },
  },
  {
    name: 'Tailwind CSS',
    image: '/tech/tailwindcss.svg',
    color: '#06B6D4',
    description: {
      es: 'Framework de CSS basado en clases utilitarias para diseñar directamente en el marcado.',
      en: 'Utility-first CSS framework for styling directly in the markup.',
    },
  },
  {
    name: 'PostgreSQL',
    image: '/tech/postgresql.svg',
    color: '#6E8EF0',
    description: {
      es: 'Base de datos relacional de código abierto, robusta y con funciones avanzadas como JSON y extensiones.',
      en: 'Robust open-source relational database with advanced features such as JSON and extensions.',
    },
  },
  {
    name: 'MySQL',
    image: '/tech/mysql.svg',
    color: '#5B9BD5',
    description: {
      es: 'Base de datos relacional de código abierto, muy extendida en aplicaciones web.',
      en: 'Open-source relational database, widely used in web applications.',
    },
  },
  {
    name: 'SurrealDB',
    image: '/tech/surrealdb.svg',
    color: '#FF00A0',
    description: {
      es: 'Base de datos multimodelo que combina documentos, grafos y tablas en un solo motor.',
      en: 'Multi-model database that combines documents, graphs, and tables in a single engine.',
    },
  },
  {
    name: 'Meilisearch',
    image: '/tech/meilisearch.svg',
    color: '#FF5CAA',
    description: {
      es: 'Motor de búsqueda de código abierto con resultados instantáneos y tolerancia a errores de escritura.',
      en: 'Open-source search engine with instant results and typo tolerance.',
    },
  },
  {
    name: 'Valkey',
    image: '/tech/valkey.svg',
    description: {
      es: 'Almacén de datos en memoria, de código abierto y compatible con Redis; se usa como caché y cola de mensajes.',
      en: 'Open-source, Redis-compatible in-memory data store used for caching and message queues.',
    },
  },
  {
    name: 'SeaweedFS (S3)',
    image: '/tech/seaweedfs.svg',
    description: {
      es: 'Sistema de almacenamiento distribuido de archivos y objetos con una API compatible con Amazon S3.',
      en: 'Distributed file and object storage with an Amazon S3-compatible API.',
    },
  },
  {
    name: { es: 'EF Core y Dapper', en: 'EF Core & Dapper' },
    image: '/tech/orm.svg',
    description: {
      es: 'Dos formas de acceder a datos en .NET: EF Core mapea tablas a objetos y Dapper ejecuta SQL directo con mínima sobrecarga.',
      en: 'Two ways to access data in .NET: EF Core maps tables to objects, while Dapper runs raw SQL with minimal overhead.',
    },
  },
  {
    name: 'Turborepo',
    image: '/tech/turborepo.svg',
    color: '#EF4444',
    description: {
      es: 'Sistema de compilación para monorepos de JavaScript que ejecuta tareas en paralelo y guarda resultados en caché.',
      en: 'Build system for JavaScript monorepos that runs tasks in parallel and caches their results.',
    },
  },
  {
    name: 'xUnit',
    image: '/tech/xunit.svg',
    description: {
      es: 'Framework de pruebas unitarias para .NET que verifica que cada parte del código se comporte como se espera.',
      en: 'Unit testing framework for .NET that checks each piece of code behaves as expected.',
    },
  },
  {
    name: 'Vitest',
    image: '/tech/vitest.svg',
    color: '#8BC34A',
    description: {
      es: 'Framework de pruebas para JavaScript y TypeScript, rápido y construido sobre Vite.',
      en: 'Fast testing framework for JavaScript and TypeScript, built on Vite.',
    },
  },
  {
    name: 'Playwright',
    image: '/tech/playwright.svg',
    color: '#45BA4B',
    description: {
      es: 'Herramienta de Microsoft para pruebas end-to-end que automatiza navegadores reales: Chromium, Firefox y WebKit.',
      en: 'Microsoft tool for end-to-end testing that automates real browsers: Chromium, Firefox, and WebKit.',
    },
  },
]

// TYPES
export type SkillItem = {
  name: string | LocalizedText // Visible technology name, localized only when it is a phrase
  image: string // Public folder logo path
  color?: string // Brand tint on hover; generic icons fall back to the theme accent
  description: LocalizedText // One or two sentences explaining what the technology is
}

// FUNCTIONS
// Warms the browser cache with every skill logo so the skills view renders without delay
export function preloadSkillIcons() {
  // Request each logo once; the browser reuses the cached file when the view mounts
  for (const skill of [...PRACTICAL_SKILLS, ...GENERAL_SKILLS]) {
    const image = new Image()
    image.src = skill.image
  }
}
