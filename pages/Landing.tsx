import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Zap, AlertTriangle, CheckCircle2, TrendingDown, TrendingUp, Globe, ClipboardList, History, Calendar, BarChart2, Award, Sprout, Lock } from 'lucide-react';

const Landing: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    { icon: ClipboardList, title: "Registro de Pasos", desc: "Registra los pisos que subes diariamente en tus clases y obtén puntos de sostenibilidad." },
    { icon: History, title: "Historial Personal", desc: "Visualiza tus registros, estadísticas y progreso de actividad física a lo largo del tiempo." },
    { icon: Calendar, title: "Horario Integrado", desc: "Gestiona tu horario de clases y recibe recomendaciones personalizadas." },
    { icon: BarChart2, title: "Estadísticas Avanzadas", desc: "Calcula calorías quemadas, minutos de actividad y tu impacto ambiental total." },
    { icon: Award, title: "Gamificación", desc: "Compite con otros usuarios y desbloquea logros sostenibles." },
    { icon: Sprout, title: "Impacto Real", desc: "Ve cómo tu actividad contribuye a la sostenibilidad del campus." },
  ];

  return (
    <div className="min-h-screen bg-emerald-600 font-display text-slate-800 flex justify-center py-8 px-4 sm:px-6">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <header className="bg-emerald-500 text-white p-8 text-center border-b-4 border-emerald-600">
          <div className="flex flex-col items-center justify-center gap-3">
            <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <Leaf size={40} className="text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight">EcoCargaUcv</h1>
            <p className="text-emerald-50 font-medium text-lg md:text-xl max-w-2xl">
              Sistema Integral de Sostenibilidad y Bienestar en Campus
            </p>
          </div>
        </header>

        {/* Content Body */}
        <div className="p-6 md:p-12 space-y-12">
            
            {/* Why Section */}
            <section>
                <h2 className="text-3xl font-bold text-center text-emerald-600 mb-8">¿Por Qué EcoCargaUcv?</h2>
                
                <div className="space-y-6">
                    {/* Problem Box */}
                    <div className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-lg shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                            <AlertTriangle className="text-amber-500" size={24} />
                            <h3 className="text-xl font-bold text-amber-600">El Problema</h3>
                        </div>
                        <p className="text-slate-700 mb-4 text-sm md:text-base">
                            En los campus universitarios actuales, el uso indiscriminado de ascensores y cables de carga consume grandes cantidades de energía eléctrica, contribuyendo a:
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-slate-600 text-sm md:text-base ml-2">
                            <li>Aumento de la huella de carbono</li>
                            <li>Consumo excesivo de energía no renovable</li>
                            <li>Sedentarismo entre estudiantes y personal</li>
                            <li>Costos operativos más altos para la institución</li>
                            <li>Impacto negativo en el medio ambiente</li>
                        </ul>
                    </div>

                    {/* Solution Box */}
                    <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-lg shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                            <Zap className="text-emerald-500" size={24} />
                            <h3 className="text-xl font-bold text-emerald-600">Nuestra Solución</h3>
                        </div>
                        <p className="text-slate-700 mb-4 text-sm md:text-base">
                            <span className="font-bold">EcoCargaUcv</span> es una plataforma gamificada que incentiva a estudiantes y personal a usar las escaleras en lugar de ascensores, y a cargar dispositivos naturalmente mediante paneles solares, promoviendo:
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-slate-600 text-sm md:text-base ml-2">
                            <li>Actividad física regular y hábitos saludables</li>
                            <li>Reducción del consumo de energía en campus</li>
                            <li>Consciencia ambiental y sostenibilidad</li>
                            <li>Competencia saludable entre usuarios</li>
                            <li>Contribución a objetivos de sostenibilidad institucional</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Impact Section */}
            <section>
                <h2 className="text-3xl font-bold text-center text-emerald-600 mb-8">Impacto Potencial</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-emerald-500 text-white p-6 rounded-xl text-center shadow-lg transform hover:-translate-y-1 transition-transform">
                        <div className="flex justify-center mb-2">
                            <TrendingDown size={40} className="text-emerald-200" />
                        </div>
                        <p className="text-4xl font-black mb-1">↓ 40%</p>
                        <p className="font-medium text-emerald-50">Reducción de Energía</p>
                    </div>
                    <div className="bg-emerald-500 text-white p-6 rounded-xl text-center shadow-lg transform hover:-translate-y-1 transition-transform">
                         <div className="flex justify-center mb-2">
                            <TrendingUp size={40} className="text-emerald-200" />
                        </div>
                        <p className="text-4xl font-black mb-1">↑ 60%</p>
                        <p className="font-medium text-emerald-50">Más Actividad Física</p>
                    </div>
                    <div className="bg-emerald-500 text-white p-6 rounded-xl text-center shadow-lg transform hover:-translate-y-1 transition-transform">
                         <div className="flex justify-center mb-2">
                            <Globe size={40} className="text-emerald-200" />
                        </div>
                        <div className="h-10 flex items-center justify-center">
                             <Leaf size={32} />
                        </div>
                        <p className="font-medium text-emerald-50 mt-1">Menor Huella de Carbono</p>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section>
                <h2 className="text-3xl font-bold text-center text-emerald-600 mb-8">Características Principales</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, idx) => (
                        <div key={idx} className="bg-slate-50 border-l-4 border-emerald-500 p-5 rounded-r-lg shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-2 mb-2">
                                <feature.icon size={20} className="text-emerald-600" />
                                <h4 className="font-bold text-lg text-slate-800">{feature.title}</h4>
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="text-center pt-8 border-t border-slate-100">
                <h3 className="text-xl md:text-2xl font-bold text-slate-700 mb-6">¿Listo para ser parte de la revolución sostenible?</h3>
                <button 
                    onClick={() => navigate('/login')}
                    className="px-12 py-4 bg-emerald-500 hover:bg-emerald-600 text-white text-lg font-bold rounded-lg shadow-lg hover:shadow-emerald-500/30 transition-all flex items-center gap-3 mx-auto"
                >
                    <Lock size={20} />
                    Iniciar Sesión
                </button>
            </section>

        </div>

        {/* Footer */}
        <footer className="bg-slate-50 p-6 text-center border-t border-slate-200">
            <p className="text-sm text-slate-500">
                © 2025 EcoCargaUcv - Promoviendo Sostenibilidad en Campus. <br className="md:hidden" />
                Todos los derechos reservados del creador <span className="font-bold text-emerald-600">Bruno Ramos La Jara</span>.
            </p>
        </footer>
      </div>
    </div>
  );
};

export default Landing;