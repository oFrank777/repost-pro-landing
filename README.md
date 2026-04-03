# 🚀 Repost PRO Enterprise - SaaS Landing Page

Portal oficial y pasarela de pagos para la extensión de limpieza de TikTok nº1 del mercado.

## 🛠️ Tecnologías
- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Estilos:** Vanilla CSS (Modern UI/UX)
- **Base de Datos:** [Supabase](https://supabase.com/)
- **Pagos:** [LemonSqueezy](https://lemonsqueezy.com/) (Merchant of Record)
- **Correos:** [Resend](https://resend.com/)

## 🏗️ Requisitos del Entorno (.env.local)

Para que el sistema de licencias automáticas funcione, debes configurar estas variables en Vercel:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url_supabase
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key
LEMONSQUEEZY_WEBHOOK_SECRET=tu_secreto_webhook
RESEND_API_KEY=tu_api_key_resend
```

## 📦 Despliegue en Vercel
1. Conecta este repositorio a un proyecto de Vercel.
2. Configura las `Environment Variables` con los valores de arriba.
3. El webhook de LemonSqueezy debe apuntar a: `https://TU_DOMINIO.vercel.app/api/webhook/lemonsqueezy`.

## 🛡️ Seguridad
- Verificación HMAC de firmas de LemonSqueezy.
- CORS configurado para aceptar peticiones solo de dominios autorizados.
- Protección contra inyección de cabeceras.

---
© 2026 Repost PRO SaaS Team. Todos los derechos reservados.
