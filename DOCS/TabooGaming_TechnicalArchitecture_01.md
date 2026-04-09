# 🏛️ Taboo Gaming — Arquitectura Técnica v1.0

---

## 1. Resumen ejecutivo

Este documento define la arquitectura técnica base para rehacer la web de Taboo Gaming desde cero.

### Prioridades del proyecto
1. Parte pública / marca  
2. SEO importante  
3. Player Space funcional  
4. Arquitectura equilibrada  
5. Sin sobreingeniería  

---

## 2. Stack tecnológico final

### Frontend
- Vite + React
- React Router

### Renderizado
- Pública → prerender / SSR
- Privada → SPA

### Backend
- Supabase
  - Postgres
  - Auth

### Base de datos
- SQL manual
- Supabase CLI

### Estilos
- Tailwind CSS
- Componentes propios

### Estado
- Zustand

### Data fetching
- TanStack Query

### Formularios
- React Hook Form + Zod

### Validación
- Zod

### Animaciones
- Framer Motion

### Media
- Cloudinary

### Calendario
- FullCalendar

### Testing
- Vitest + Testing Library

### Calidad
- TypeScript
- ESLint
- Prettier

---

## 3. Arquitectura general

La app se divide en dos partes principales:

### 1. Sitio público
- branding
- SEO
- contenido
- blog
- roster
- talentos
- partners
- tryouts

### 2. Player Space
- calendario
- reservas
- perfil
- coaching
- stats
- panel por roles

---

## 4. Renderizado

### Pública
- prerender / SSR
- SEO optimizado
- metadata dinámica
- páginas indexables

### Privada
- SPA
- navegación rápida
- enfoque en UX interna

---

## 5. Estructura funcional

### Público
- Inicio
- Roster
- Talentos
- About
- Partners
- Blog
- Blog detalle
- Juegos
- Contacto / Tryouts

### Privado
- Calendario (landing)
- Eventos
- Reservas
- Perfil
- Stats
- Blogs (writer)
- Admin

---

## 6. Roles

### Player
- ver calendario
- reservar
- ver eventos
- ver stats

### Writer
- crear blogs
- editar
- publicar

### Coach
- crear eventos
- gestionar coaching

### Admin
- gestionar todo
- moderar contenido

---

## 7. Base de datos

### Estrategia
- SQL manual
- migraciones versionadas
- RLS
- funciones SQL

### Entidades
- profiles
- roles
- blogs
- newsletter
- talents
- partners
- teams
- team_members
- events
- coaching_slots
- bookings
- tryouts
- contact

---

## 8. Contenido

- Todo en Supabase
- Editor simple inicialmente
- Evolución futura a editor más avanzado

---

## 9. Media

- Cloudinary
- uso para:
  - blog
  - roster
  - talentos
  - branding
  - hero

---

## 10. Internacionalización

- Pública → Español + Inglés  
- Privada → Español  

---

## 11. Panel admin

- dentro del mismo proyecto
- separado visualmente

---

## 12. SEO

### Objetivos
- indexación completa
- blog fuerte
- metadata
- Open Graph
- sitemap

### Implementación
- prerender / SSR
- URLs limpias

---

## 13. Responsive

- mobile-first
- hero adaptable
- navegación clara
- calendario usable

---

## 14. Principios

### Sí
- diseño propio
- bloques grandes
- SEO correcto
- simplicidad

### No
- exceso de cards
- plantillas genéricas
- sobreingeniería

---

## 15. Riesgos

### SEO + Vite
Mitigación:
- usar prerender/SSR

### Componentes propios
Mitigación:
- construir design system sólido

### SQL manual
Mitigación:
- migraciones ordenadas
- Supabase CLI

---

## 16. Estructura de carpetas

src/
  app/
    public/
    private/
    admin/
  components/
  features/
  hooks/
  lib/
  stores/
  schemas/
  services/
  styles/

---

## 17. Roadmap

### Fase 1
- setup base
- auth
- layout
- design system

### Fase 2
- web pública
- SEO
- blog
- contenido

### Fase 3
- player space
- calendario
- reservas

### Fase 4
- panel admin
- contenido

### Fase 5
- optimización
- testing
- polish

---

## 18. Conclusión

Stack final:

- Vite + React  
- React Router  
- Supabase  
- Tailwind + custom UI  
- Framer Motion  
- Zustand  
- TanStack Query  
- React Hook Form + Zod  
- Cloudinary  
- FullCalendar  

Resultado esperado:

- web premium  
- identidad fuerte  
- SEO sólido  
- sistema escalable  
- sin complejidad innecesaria  

---

## 19. Estado

Versión: 1.0  
Proyecto: Taboo Gaming  
Estado: aprobado  