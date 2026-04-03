import React from "react";

export default function BillingPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f8fafc] font-sans selection:bg-[#fe2c55]/30">
      <nav className="border-b border-white/5 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center">
          <a href="/" className="font-extrabold text-xl flex items-center gap-2 group">
            <span className="bg-gradient-to-r from-[#fe2c55] to-[#25f4ee] bg-clip-text text-transparent group-hover:opacity-80 transition-opacity">Repost PRO</span>
          </a>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-24 text-center">
        <div className="w-20 h-20 bg-[#fe2c55]/10 border border-[#fe2c55]/20 rounded-3xl flex items-center justify-center text-3xl mx-auto mb-8 shadow-[0_0_50px_rgba(254,44,85,0.1)]">
          💳
        </div>
        
        <h1 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-white via-white to-white/40 bg-clip-text text-transparent">
          Portal de Suscripción
        </h1>
        
        <p className="text-xl text-[#94a3b8] mb-12 max-w-xl mx-auto leading-relaxed">
          Para gestionar tu licencia, ver facturas o actualizar tu método de pago, haz clic en el botón de abajo para ir al portal oficial de LemonSqueezy.
        </p>

        <div className="glass-panel p-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#fe2c55]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <h2 className="text-2xl font-bold text-white mb-4 relative z-10">LemonSqueezy Portal</h2>
          <p className="text-[#64748b] mb-8 relative z-10 uppercase tracking-widest text-xs font-bold">Seguridad Nivel Bancario</p>
          
          <a 
            href="https://app.lemonsqueezy.com/my-orders" 
            target="_blank"
            className="inline-block btn-premium px-10 py-4 rounded-2xl font-bold text-white shadow-2xl hover:scale-[1.02] active:scale-95 transition-all relative z-10"
          >
            Abrir Mi Portal de Pedidos
          </a>
          
          <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-center gap-6 opacity-30">
             <span className="text-xs font-bold">LEMON SECURE</span>
             <span className="text-xs font-bold">SSL ENCRYPTION</span>
          </div>
        </div>

        <div className="mt-16 text-[#475569] text-sm">
          ¿Tienes problemas con tu pago? <br />
          Escríbenos a <a href="mailto:theultimate_warrior2015@outlook.com" className="text-[#25f4ee] hover:underline">theultimate_warrior2015@outlook.com</a>
        </div>
      </main>
    </div>
  );
}
