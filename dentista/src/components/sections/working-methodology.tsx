'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

const FadeInWhenVisible = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};

const equipmentItems = [
  { name: 'Cámara intraoral digital', desc: 'Alta definición para diagnóstico y registro.' },
  { name: 'Scanner intraoral digital con IA', desc: 'Imagen 3D e informe de salud con inteligencia artificial.' },
  { name: 'Radiovisiografía digital', desc: 'Menor radiación para un diagnóstico preciso.' },
  { name: 'Aire abrasivo', desc: 'Rápida eliminación de caries sin anestesia.' },
  { name: 'Luz LED Valo-X', desc: 'Polimerización completa y activación de blanqueamiento.' },
  { name: 'Impresora 3D AccuFab', desc: 'Restauraciones adhesivas impresas al momento.' },
  { name: 'Airstream biofilm ABC', desc: 'Pulidor de aire sin contacto y control de temperatura.' },
  { name: 'Autoclave digital', desc: 'Esterilización completa del instrumental.' },
  { name: 'Diagnodent pen láser', desc: 'Diagnóstico precoz sin radiación.' },
  { name: 'Microscopio Extaro 300', desc: 'Extrema magnificación para máxima precisión.' },
];

const treatments = [
  {
    title: 'Blanqueamiento Dental',
    description: 'Técnica profesional con luz LED Valo-X para resultados visibles desde la primera sesión.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    title: 'Estética Dental',
    description: 'Carillas, restauraciones adhesivas y diseño de sonrisa con tecnología 3D.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    gradient: 'from-blue-400 to-cyan-500',
  },
  {
    title: 'Restauraciones Adhesivas',
    description: 'Técnicas mínimamente invasivas con resinas de última generación.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    gradient: 'from-emerald-400 to-teal-500',
  },
  {
    title: 'Prevención y Diagnóstico',
    description: 'Scanner con IA y láser diagnóstico para detección temprana.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    gradient: 'from-violet-400 to-purple-500',
  },
];

export default function WorkingMethodology() {
  return (
    <div className="bg-gradient-to-b from-white to-slate-50">
      {/* Modalidad Section */}
      <section id="modalidad" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeInWhenVisible>
              <div>
                <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 text-sm font-medium rounded-full mb-4">
                  Nuestra Filosofía
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                  Modalidad de <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Trabajo</span>
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  Pensada para brindar la mayor comodidad durante las sesiones, en un ambiente de amabilidad y privacidad. Estricta metodología de trabajo que refleja calidad de servicio, seguridad, eficacia y puntualidad.
                </p>
                <div className="flex flex-wrap gap-3">
                  {['Calidad', 'Seguridad', 'Eficacia', 'Puntualidad'].map((item, i) => (
                    <span key={i} className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm text-slate-700 shadow-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.2}>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-3xl blur-2xl opacity-20 transform rotate-3" />
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4faa978d-3fbb-453e-8693-7dcd6db1ffb1-dentalpalermo-com-ar/assets/images/a4ce62_ed7fbf4d39e8485eb5a4da80c74d5981f001-4.jpg"
                    alt="Microscopio Extaro 300"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </FadeInWhenVisible>
          </div>
        </div>
      </section>

      {/* Primera Consulta Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <FadeInWhenVisible>
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-600 text-sm font-medium rounded-full mb-4">
                Tu Primera Visita
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Primera Consulta
              </h2>
              <p className="text-slate-500 max-w-2xl mx-auto">
                Diagnóstico completo con tecnología de punta para un plan de tratamiento personalizado
              </p>
            </div>
          </FadeInWhenVisible>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Diagnóstico Completo',
                desc: 'Revisación minuciosa con scanner digital, radiografía y láser fluorescente.',
              },
              {
                step: '02',
                title: 'Plan Personalizado',
                desc: 'Evaluación de alternativas y cronología detallada enviada por email.',
              },
              {
                step: '03',
                title: 'Atención Premium',
                desc: 'Dedicamos todo el tiempo necesario con materiales certificados ADA.',
              },
            ].map((item, i) => (
              <FadeInWhenVisible key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="relative p-8 bg-gradient-to-br from-slate-50 to-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/50 group"
                >
                  <span className="absolute top-6 right-6 text-6xl font-bold text-slate-100 group-hover:text-blue-50 transition-colors">
                    {item.step}
                  </span>
                  <div className="relative">
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                </motion.div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* Equipamiento Section */}
      <section id="equipamiento" className="py-20 px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <FadeInWhenVisible>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-white/10 text-blue-300 text-sm font-medium rounded-full mb-4 backdrop-blur-sm">
                Tecnología de Punta
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Equipamiento <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Premium</span>
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Contamos con el equipo odontológico más moderno para brindarle la mayor efectividad y seguridad
              </p>
            </div>
          </FadeInWhenVisible>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {equipmentItems.map((item, i) => (
              <FadeInWhenVisible key={i} delay={i * 0.05}>
                <motion.div
                  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  className="p-5 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-blue-500/30 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-white text-sm mb-1">{item.name}</h3>
                  <p className="text-slate-400 text-xs">{item.desc}</p>
                </motion.div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* Tratamientos Section */}
      <section id="tratamientos" className="py-20 px-6 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto">
          <FadeInWhenVisible>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 text-sm font-medium rounded-full mb-4">
                Nuestros Servicios
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Tratamientos <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Especializados</span>
              </h2>
              <p className="text-slate-500 max-w-2xl mx-auto">
                Especialistas en estética dental y blanqueamiento profesional con la más alta tecnología
              </p>
            </div>
          </FadeInWhenVisible>

          <div className="grid md:grid-cols-2 gap-6">
            {treatments.map((treatment, i) => (
              <FadeInWhenVisible key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className="relative p-8 bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden group"
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${treatment.gradient} opacity-10 rounded-full blur-2xl transform translate-x-8 -translate-y-8 group-hover:opacity-20 transition-opacity`} />
                  
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${treatment.gradient} text-white mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {treatment.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{treatment.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{treatment.description}</p>
                  
                  <motion.div
                    className="mt-6 flex items-center text-blue-600 font-medium group-hover:translate-x-2 transition-transform"
                    whileHover={{ x: 5 }}
                  >
                    <span>Más información</span>
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </motion.div>
                </motion.div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
