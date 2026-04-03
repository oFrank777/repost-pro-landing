import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white overflow-hidden font-sans">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#25f4ee]/10 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-100px] left-0 w-96 h-96 bg-[#fe2c55]/10 blur-[100px] rounded-full pointer-events-none"></div>

      <nav className="container mx-auto px-6 py-6 flex justify-between items-center relative z-10 border-b border-white/5">
        <div className="text-2xl font-bold tracking-tight">Repost <span className="text-gradient">PRO</span></div>
        <div className="hidden sm:flex gap-4">
          <a href="#features" className="text-gradient hover:text-white transition px-3 py-2">Funciones</a>
          <a href="#pricing" className="text-gradient hover:text-white transition px-3 py-2">Precios</a>
        </div>
      </nav>

      <main className="container mx-auto px-6 pt-24 pb-32 flex flex-col items-center text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-8 backdrop-blur-md" id="features">
          <span className="w-2 h-2 rounded-full bg-[#25f4ee] animate-pulse"></span>
          Extensión para Google Chrome
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight max-w-4xl">
          Limpia tu historial de TikTok en <span className="text-gradient">Piloto Automático</span>.
        </h1>

        <p className="text-xl text-gray-400 mb-12 max-w-2xl">
          Deja de hacer clic manualmente miles de veces. Nuestra inteligencia simula comportamiento humano saltando bloqueos para deshacer todos tus reposts en cuestión de horas.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-24 w-full sm:w-auto">
          <button className="btn-premium px-8 py-4 rounded-xl font-bold text-lg text-white w-full sm:w-auto">
            Decargar Gratis (80 Usos)
          </button>
          <button className="px-8 py-4 rounded-xl font-bold text-lg text-white bg-white/5 border border-white/10 hover:bg-white/10 transition w-full sm:w-auto">
            Ver Demo en Video
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-[#25f4ee]/30 transition duration-300">
            <div className="text-4xl mb-4">🛡️</div>
            <h3 className="text-xl font-bold mb-2">100% Inhackeable</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Fingerprint de hardware y protección en la nube. Validamos cada dispositivo encriptando la data para un acceso seguro.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-[#fe2c55]/30 transition duration-300">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold mb-2">Humanización Real</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Esquivamos bloqueos de red de TikTok insertando pausas inteligentes que mimetizan la navegación de una persona real.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-[#25f4ee]/30 transition duration-300">
            <div className="text-4xl mb-4">⚙️</div>
            <h3 className="text-xl font-bold mb-2">Ajustes Enterprise</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Controla el límite de parada, recibe inyección de selectores dinámicos en la nube y optimiza la velocidad en vivo.</p>
          </div>
        </div>
      </main>

      <section className="bg-black/40 py-24 relative z-10 border-t border-white/5" id="pricing">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 tracking-tight">Planes Simples, Sin Trucos</h2>

          <div className="flex flex-col md:flex-row justify-center gap-8 max-w-4xl mx-auto text-left">
            <div className="flex-1 p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col">
              <h3 className="text-2xl font-bold mb-2 text-gray-200">Prueba Libre</h3>
              <div className="text-5xl font-extrabold mb-6 text-white">$0 <span className="text-lg text-gray-500 font-normal">/ lifetime</span></div>
              <ul className="mb-8 space-y-4 text-gray-300 flex-1">
                <li className="flex items-center gap-3">
                  <span className="text-green-400">✓</span> 80 Borrados Gratuitos
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-green-400">✓</span> Velocidad Humana
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <span>✕</span> Soporte Prioritario
                </li>
              </ul>
              <button className="w-full py-4 rounded-xl bg-white/10 hover:bg-white/20 transition font-bold text-white mt-auto">Descargar Extensión</button>
            </div>

            <div className="flex-1 p-8 rounded-3xl bg-[#09090b] border border-[#25f4ee]/50 relative overflow-hidden flex flex-col shadow-[0_0_40px_rgba(37,244,238,0.1)]">
              <div className="absolute top-0 right-0 px-4 py-1.5 bg-gradient-to-r from-[#fe2c55] to-[#25f4ee] text-xs font-bold rounded-bl-xl tracking-wider">POPULAR</div>
              <div className="absolute inset-0 bg-gradient-to-b from-[#25f4ee]/5 to-transparent -z-10"></div>

              <h3 className="text-2xl font-bold mb-2 text-white">Licencia PRO</h3>
              <div className="text-5xl font-extrabold mb-6 text-white">$5 <span className="text-lg text-gray-500 font-normal">/ pago único</span></div>
              <ul className="mb-8 space-y-4 text-gray-300 flex-1">
                <li className="flex items-center gap-3">
                  <span className="text-[#25f4ee]">✓</span> Borrados Ilimitados (Global)
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#25f4ee]">✓</span> Control de Riesgo y Pausas
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#25f4ee]">✓</span> Actualizaciones de Dominio
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#25f4ee]">✓</span> Licencia Multipantalla (x2)
                </li>
              </ul>
              <a
                href="https://repostprotiktok.lemonsqueezy.com/checkout/buy/a03ae3df-a9b4-4e2a-b9d1-6b3a455fc2e1" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-premium py-4 rounded-xl font-bold text-white mt-auto tracking-wide block text-center shadow-lg hover:brightness-110"
              >
                Comprar Licencia ($5)
              </a>
            </div>
          </div>

          <p className="mt-12 text-sm text-gray-500">
            Pago 100% seguro procesado vía Stripe. Acceso instantáneo al código de activación.
          </p>
        </div>
      </section>

      <footer className="container mx-auto px-6 py-16 text-center text-gray-500 border-t border-white/5 relative z-10 text-sm">
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-8 font-medium">
          <a href="/terms" className="hover:text-white transition-colors">Términos de Servicio</a>
          <a href="/privacy" className="hover:text-white transition-colors">Política de Privacidad</a>
          <a href="mailto:theultimate_warrior2015@outlook.com" className="hover:text-white transition-colors">Soporte Técnico</a>
        </div>
        <p className="mb-4">© 2026 Repost PRO Enterprise SaaS. Todos los derechos reservados.</p>
        <p className="text-[10px] max-w-2xl mx-auto leading-relaxed uppercase tracking-widest opacity-30">
          No afiliado, asociado, autorizado, respaldado ni conectado oficialmente de ninguna manera con TikTok Inc., ByteDance, o cualquiera de sus subsidiarias o afiliados.
        </p>
      </footer>
    </div>
  );
}
