/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="min-h-screen bg-bg-deep text-text-main font-sans flex flex-col overflow-hidden">
      <header className="h-20 px-10 flex items-center justify-between border-b border-border-glass">
        <div className="font-serif text-2xl italic tracking-widest">
          REAK-T <span className="font-sans not-italic font-extrabold text-sm ml-2 text-accent-cyan">FLUX</span>
        </div>
        <div className="flex gap-6 text-[11px] uppercase tracking-widest">
          <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-[0_0_8px_#00F0FF]"></div> AURA ACTIVE</div>
          <div className="flex items-center gap-2">ECO-SYNC: 98%</div>
          <div className="flex items-center gap-2">SEC-PROTO: LEVEL 5</div>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-[260px_1fr_300px] gap-5 p-5">
        {/* Left Column: Navigation */}
        <aside className="bg-bg-panel border border-border-glass rounded-xl p-5 flex flex-col">
          <h2 className="text-[11px] uppercase tracking-widest text-text-dim mb-5">Gestión FLUX</h2>
          <nav className="list-none">
            {['Dashboard 360°', 'Gestión de Huéspedes', 'Check-in Autónomo', 'Conserjería Digital', 'Optimización Energética', 'Mantenimiento Legal'].map((item, i) => (
              <div key={item} className={`py-3 border-b border-border-glass text-sm flex justify-between cursor-pointer ${i === 0 ? 'text-accent-cyan border-accent-cyan' : 'text-text-dim'}`}>
                <span>{item}</span>
                {i > 0 && i < 3 && <span>{i === 1 ? '124' : '12'}</span>}
              </div>
            ))}
          </nav>
          <div className="mt-auto pt-5">
            <div className="text-[10px] text-text-dim uppercase">Propiedad</div>
            <div className="text-sm mt-1">Hotel Grand Horizon</div>
          </div>
        </aside>

        {/* Center: Main Monitoring */}
        <section className="grid grid-rows-[140px_1fr] gap-5">
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Flujo de Elevadores', value: 'Optimal' },
              { label: 'Ocupación QR', value: '84%' },
              { label: 'Alertas Activas', value: '00', color: 'text-accent-cyan' }
            ].map(stat => (
              <div key={stat.label} className="bg-white/5 border border-border-glass rounded-lg p-4">
                <div className="text-[10px] text-text-dim uppercase">{stat.label}</div>
                <div className={`text-3xl font-light mt-1 ${stat.color || ''}`}>{stat.value}</div>
              </div>
            ))}
          </div>

          <div className="bg-bg-panel border border-border-glass rounded-xl p-5 flex items-center justify-center relative bg-gradient-to-b from-accent-cyan/5 to-transparent">
            <div className="w-30 h-50 border border-accent-cyan relative flex flex-col items-center justify-center">
              <span className="absolute -top-6 text-[10px] text-accent-cyan">CABINA ALPHA-01</span>
              <div className="font-serif italic text-xl">Nivel 14</div>
              <div className="text-[9px] mt-2 text-accent-cyan">DESCENDIENDO</div>
            </div>
            <div className="absolute right-5 top-5 text-right">
              <div className="text-[10px] text-text-dim uppercase">Monitoreo Predictivo</div>
              <div className="text-[11px] text-accent-cyan">Vibración: 0.02mm/s (Normal)</div>
              <div className="text-[11px] text-accent-cyan">Carga: 340kg</div>
            </div>
          </div>
        </section>

        {/* Right: AURA Security Feed */}
        <aside className="bg-bg-panel border border-border-glass rounded-xl p-5 flex flex-col">
          <h2 className="text-[11px] uppercase tracking-widest text-text-dim mb-5">Módulo AURA Security</h2>
          <div className="flex-1 text-xs leading-relaxed overflow-hidden">
            {[
              { time: '14:20:05', text: 'AURA detectó apertura lenta en Cabina Beta. Técnico notificado vía HTTP.', color: 'border-accent-orange' },
              { time: '13:45:12', text: 'Check-out inteligente completado: Habitación 402. Bitácora actualizada.', color: 'border-accent-orange' },
              { time: '13:10:44', text: 'Interacción AURA: Pedido de Room Service canalizado a cocina.', color: 'border-accent-cyan' },
              { time: '12:55:00', text: 'Rescate Psicológico Activo: Simulación diaria de protocolo completada.', color: 'border-accent-orange' },
            ].map((log, i) => (
              <div key={i} className={`mb-4 pl-3 border-l ${log.color}`}>
                <span className="text-[10px] text-accent-orange block mb-1">{log.time}</span>
                {log.text}
              </div>
            ))}
          </div>
          <div className="bg-accent-orange/10 p-4 rounded-lg border border-accent-orange/20">
            <div className="text-[10px] text-accent-orange uppercase">Estado de Alianza</div>
            <div className="text-xs font-bold mt-1">Ascensores Global Connected</div>
          </div>
        </aside>
      </main>

      <footer className="h-10 bg-accent-cyan/5 border-t border-border-glass flex items-center px-10 text-[10px] text-text-dim tracking-wider">
        <span className="bg-accent-cyan text-bg-deep px-2 py-0.5 rounded-sm font-bold mr-3 uppercase">Legal Compliance</span>
        Bitácora de mantenimiento legalmente válida generada para: Periodo Septiembre 2023. Certificación ISO-9001 Activa. Reak-t Flux V2.4.0
      </footer>
    </div>
  );
}
