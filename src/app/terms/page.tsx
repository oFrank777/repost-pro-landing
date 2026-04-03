import React from "react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f8fafc] font-sans selection:bg-[#fe2c55]/30">
      <nav className="border-b border-white/5 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center">
          <a href="/" className="font-extrabold text-xl flex items-center gap-2 group">
            <span className="bg-gradient-to-r from-[#fe2c55] to-[#25f4ee] bg-clip-text text-transparent group-hover:opacity-80 transition-opacity">Repost PRO</span>
          </a>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h1 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
          Términos de Servicio
        </h1>
        <p className="text-[#94a3b8] mb-12 flex items-center gap-2">
          <span className="w-8 h-[1px] bg-[#fe2c55]"></span>
          Última actualización: Abril 2, 2026
        </p>

        <section className="space-y-12 text-[#94a3b8] leading-relaxed">
          <div className="glass-panel p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-white mb-4">1. Aceptación del Software</h2>
            <p>
              Al descargar e instalar la extensión Repost PRO, usted acepta quedar vinculado por estos términos. El software se proporciona "tal cual" y su uso es bajo su propia responsabilidad.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4">2. Uso Responsable y Seguridad</h2>
            <p className="mb-4">
              Repost PRO es una herramienta de automatización para la gestión de contenido compartido en TikTok. El usuario es el único responsable de cumplir con los términos de servicio de la plataforma de terceros (TikTok).
            </p>
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-200 text-sm">
              <strong>⚠️ ADVERTENCIA:</strong> Aunque implementamos algoritmos de humanización (Jittering) y límites de seguridad diarios, el uso excesivo de automatización puede llevar a sanciones por parte de TikTok. Repost PRO no se hace responsable por suspensiones de cuentas.
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4">3. Suscripciones y Pagos</h2>
            <p>
              Las licencias son personales e intransferibles. Los pagos son procesados de forma segura a través de <b>LemonSqueezy</b>. No almacenamos información de tarjetas de crédito en nuestros servidores. Una vez confirmado el pago, se emitirá una licencia digital intransferible.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4">4. Política de Reembolsos</h2>
            <p>
              Ofrecemos una prueba gratuita de 30 usos para que evalúe el software. Una vez adquirida una licencia PRO, las solicitudes de reembolso se evaluarán caso por caso dentro de los primeros 7 días si el software presenta fallos técnicos demostrables que no podamos resolver.
            </p>
          </div>

          <div className="pt-12 border-t border-white/5 text-sm text-center">
            <p>© 2026 Repost PRO Enterprise. Todos los derechos reservados.</p>
            <p className="mt-2">Contacto legal: <a href="mailto:theultimate_warrior2015@outlook.com" className="text-[#25f4ee] hover:underline">theultimate_warrior2015@outlook.com</a></p>
          </div>
        </section>
      </main>
    </div>
  );
}
