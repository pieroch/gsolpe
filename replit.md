# SoftwareTech Solutions - Portal Corporativo

## Overview
Portal web corporativo para empresa de soluciones de software especializada en sistemas empresariales para diferentes industrias en Perú (minería, retail, logística, manufactura). El sitio presenta servicios, productos y dashboards con OpenData de Perú.

## Project Structure

### Frontend (React + TypeScript + Tailwind + Shadcn)
- **Home Page** (`client/src/pages/home.tsx`): Página principal con todas las secciones
  - Hero section con valor de propuesta y CTA
  - Servicios por industria (4 cards)
  - Showcase del producto de inventario (3 features con imágenes)
  - Galería de dashboards con OpenData de Perú (8 dashboards)
  - Sección de valor diferencial
  - Formulario de contacto funcional
- **Navigation** (`client/src/components/navigation.tsx`): Navegación sticky responsive
- **Footer** (`client/src/components/footer.tsx`): Footer multi-columna con links y newsletter

### Backend (Express + TypeScript)
- **Storage** (`server/storage.ts`): In-memory storage para contactos
- **Routes** (`server/routes.ts`): 
  - `POST /api/contacts` - Crear contacto con validación Zod y notificación por email
  - `GET /api/contacts` - Obtener todos los contactos
- **Email Service** (`server/email.ts`): Servicio de email con Resend
  - Envía notificaciones HTML y texto plano
  - Fallback a console.log si Resend no está configurado

### Schema (`shared/schema.ts`)
- **Contact**: id, name, email, company (optional), industry, message, createdAt
- Validación con Zod para email, nombre mínimo 2 caracteres, mensaje mínimo 10 caracteres

### Generated Images
Todas ubicadas en `attached_assets/generated_images/`:
- Hero dashboard analytics interface
- 3 screenshots del producto de inventario (lista, dashboard, mapa)
- 8 dashboards con OpenData de Perú (minería, economía, demografía, educación, comercio, turismo, agricultura, salud)

## Email Configuration (Optional)

El sistema puede enviar notificaciones por email usando Resend. Para habilitar esta funcionalidad:

1. Configurar las siguientes variables de entorno:
   - `RESEND_API_KEY`: Tu API key de Resend
   - `CONTACT_FROM_EMAIL`: Email desde el que se enviarán las notificaciones (default: contacto@softwaretech.pe)
   - `CONTACT_TO_EMAIL`: Email de destino para las notificaciones (default: ventas@softwaretech.pe)

2. Si estas variables no están configuradas, las notificaciones se registrarán en la consola del servidor.

## Design System
Siguiendo `design_guidelines.md`:
- **Colors**: Deep Navy (220 45% 15%), Tech Blue (210 85% 45%), Success Green, Alert Orange
- **Typography**: Inter font family
- **Spacing**: py-20, py-24 para secciones
- **Container**: max-w-7xl
- **Components**: Shadcn UI components (sin hover-elevate manual en Buttons)

## Features Implemented
✅ Navegación sticky con smooth scroll
✅ Hero section con gradient background
✅ 4 cards de industrias con iconos y features
✅ 3 secciones de producto con layout alternado
✅ Galería de 8 dashboards con categorías
✅ Sección de propuesta de valor con 4 beneficios
✅ Formulario de contacto funcional con validación
✅ Email notifications con Resend (con fallback)
✅ Footer completo con links, social media y newsletter
✅ Responsive design mobile-first
✅ data-testid en todos los elementos interactivos
✅ Estados de loading y error en formulario
✅ Toast notifications
✅ SEO meta tags en español

## Recent Changes
- 2025-10-20: Implementación inicial completa del portal
  - Frontend: Todos los componentes con diseño profesional
  - Backend: API endpoints para contactos con email notifications
  - Imágenes: 12 imágenes generadas para hero, productos y dashboards
  - Email: Integración de Resend con fallback a console

## User Preferences
- Idioma: Español
- Público objetivo: Empresas en Perú (minería, retail, logística)
- Estilo: Profesional, moderno, corporativo pero accesible

## Technical Stack
- Frontend: React 18, Wouter, TanStack Query, Shadcn UI, Tailwind CSS
- Backend: Express, TypeScript
- Email: Resend
- Validation: Zod
- Icons: Lucide React
- Forms: React Hook Form + Zod Resolver
