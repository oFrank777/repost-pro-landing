import React from "react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f8fafc] font-sans selection:bg-[#25f4ee]/30 tracking-tight">
      <nav className="border-b border-white/5 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center">
          <a href="/" className="font-extrabold text-xl flex items-center gap-2 group">
            <span className="bg-gradient-to-r from-[#fe2c55] to-[#25f4ee] bg-clip-text text-transparent group-hover:opacity-80 transition-opacity transition-all group-active:scale-95 duration-200">Repost PRO</span>
          </a>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-20 animate-in fade-in slide-in-from-bottom-6 duration-1000">
        <h1 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-[#25f4ee] via-white to-white/40 bg-clip-text text-transparent">
          Privacidad y Datos
        </h1>
        <p className="text-[#94a3b8] mb-16 flex items-center gap-2">
          <span className="w-12 h-[1px] bg-[#25f4ee]"></span>
          Compromiso Enterprise con tu Seguridad
        </p>

        <section className="space-y-16">
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">1. Tu Privacidad es nuestra Prioridad</h2>
            <p className="text-[#94a3b8] leading-relaxed">
              Repost PRO ha sido diseñado bajo la filosofía de "Privacidad por Diseño". No recopilamos su historial de navegación, ni sus mensajes privados, ni ningún dato personal más allá de lo estrictamente necesario para la operatividad de la licencia y la telemetría de errores del bot.
            </p>
          </div>

          <div className="bg-gradient-to-br from-white/5 to-transparent p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#fe2c55]/10 rounded-full blur-3xl -translate-y-12 translate-x-12"></div>
            <h2 className="text-2xl font-bold text-white mb-6">2. Datos Recopilados</h2>
            <ul className="space-y-4 text-[#94a3b8]">
              <li className="flex items-start gap-3">
                <span className="text-[#25f4ee] mt-1">✦</span>
                <div>
                  <strong>Identificador de Dispositivo (Fingerprinting):</strong> Una huella digital única generada de su navegador para validar su licencia y prevenir abusos de la prueba gratuita.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#25f4ee] mt-1">✦</span>
                <div>
                  <strong>Métricas de Uso:</strong> Cantidad de videos eliminados para mostrarle sus estadísticas de ahorro de tiempo.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#25f4ee] mt-1">✦</span>
                <div>
                  <strong>Telemetría de Errores:</strong> Informes técnicos anónimos cuando el bot no detecta un botón de TikTok para que podamos corregirlo.
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-6">3. Terceros y Almacenamiento</h2>
            <p className="text-[#94a3b8] leading-relaxed">
              Sus datos se almacenan de forma segura en <b>Supabase</b> (infraestructura Amazon AWS) con encriptación en tránsito y en reposo. Las transacciones financieras son gestionadas exclusivamente por <b>Stripe</b>; nosotros nunca vemos ni almacenamos los datos de su tarjeta de crédito.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-6">4. Tus Derechos</h2>
            <p className="text-[#94a3b8] leading-relaxed">
              Usted tiene derecho a solicitar la eliminación completa de sus datos de nuestra base de datos en cualquier momento enviando un correo a <a href="mailto:theultimate_warrior2015@outlook.com" className="text-[#25f4ee] hover:underline">theultimate_warrior2015@outlook.com</a>. Responderemos a su solicitud en menos de 48 horas laborales.
            </p>
          </div>

          <div className="pt-20 border-t border-white/5 text-xs text-center text-[#475569] uppercase tracking-[0.2em]">
            Digital Privacy Certification — © 2026 REPOST PRO LTD.
          </div>
        </section>
      </main>
    </div>
  );
}
