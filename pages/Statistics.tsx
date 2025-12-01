
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Zap, Activity, TrendingUp, Battery, BatteryCharging, Leaf, CheckCircle2, CircleDashed, Check, Clock } from 'lucide-react';

const Statistics: React.FC = () => {
  const [period, setPeriod] = useState("7d");
  const [data, setData] = useState<any[]>([]);
  
  // Success Banner State
  const location = useLocation();
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);
  const [successData, setSuccessData] = useState({ floors: 0, solar: 0 });

  // Mock Data representing a typical week of activity for Bruno Ramos
  const MOCK_HISTORY = [
    { id: 1, day: "Lunes", course: "Constitución y Derechos Humanos", type: "Teoría", floor: 3, calories: 45, wirelessEarned: 15, wirelessUsed: 15 },
    { id: 2, day: "Martes", course: "Gestión de Proyectos", type: "Teoría", floor: 2, calories: 30, wirelessEarned: 10, wirelessUsed: 10 },
    { id: 3, day: "Martes", course: "Gestión de Proyectos", type: "Práctica", floor: 2, calories: 30, wirelessEarned: 10, wirelessUsed: 0 }, // Didn't use it
    { id: 4, day: "Miércoles", course: "Risk and Security of Information", type: "Teoría", floor: 4, calories: 60, wirelessEarned: 20, wirelessUsed: 20 },
    { id: 5, day: "Miércoles", course: "Risk and Security", type: "Laboratorio", floor: 5, calories: 75, wirelessEarned: 25, wirelessUsed: 25 },
    { id: 6, day: "Jueves", course: "Calidad de Software", type: "Teoría", floor: 2, calories: 30, wirelessEarned: 10, wirelessUsed: 0 },
    { id: 7, day: "Jueves", course: "Calidad de Software", type: "Práctica", floor: 2, calories: 30, wirelessEarned: 10, wirelessUsed: 10 },
    { id: 8, day: "Viernes", course: "Gestión de IoT", type: "Teoría", floor: 3, calories: 45, wirelessEarned: 15, wirelessUsed: 15 },
    { id: 9, day: "Viernes", course: "Gestión de IoT", type: "Práctica", floor: 3, calories: 45, wirelessEarned: 15, wirelessUsed: 0 },
    { id: 10, day: "Sábado", course: "Tutoría VII Proyecto", type: "Teoría", floor: 1, calories: 15, wirelessEarned: 5, wirelessUsed: 5 },
  ];

  // Load data from LocalStorage or use Mock
  useEffect(() => {
    const stored = localStorage.getItem('activityHistory');
    if (stored) {
        const newItems = JSON.parse(stored);
        setData([...newItems, ...MOCK_HISTORY]);
    } else {
        setData(MOCK_HISTORY);
    }

    // Check for success state from navigation
    if (location.state?.success) {
        setShowSuccessBanner(true);
        setSuccessData({
            floors: location.state.floors,
            solar: location.state.solar
        });
        
        // Hide after 5 seconds
        const timer = setTimeout(() => setShowSuccessBanner(false), 5000);
        
        // Clear history state to prevent showing on refresh
        window.history.replaceState({}, document.title);
        
        return () => clearTimeout(timer);
    }
  }, [location]);

  // Calculate Totals
  const totalFloors = data.reduce((acc, curr) => acc + curr.floor, 0);
  const totalCalories = data.reduce((acc, curr) => acc + curr.calories, 0);
  const totalEarned = data.reduce((acc, curr) => acc + curr.wirelessEarned, 0);
  const totalUsed = data.reduce((acc, curr) => acc + curr.wirelessUsed, 0);
  const totalAvailable = totalEarned - totalUsed;

  // Filter for Usage History Table
  const usageHistory = data.filter(item => item.wirelessUsed > 0);

  const StatCard = ({ title, value, unit, icon: Icon, color }: any) => (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start mb-4">
            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{title}</h3>
            <div className={`p-3 rounded-full ${color} bg-opacity-10`}>
                <Icon size={24} className={color.replace('bg-', 'text-')} />
            </div>
        </div>
        <div className="flex items-baseline gap-2">
            <span className="text-3xl md:text-4xl font-black text-text-light dark:text-white tracking-tight">{value}</span>
            <span className="text-sm text-gray-500 font-medium">{unit}</span>
        </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto pb-10 relative">
      
      {/* Success Banner */}
      {showSuccessBanner && (
        <div className="bg-emerald-100 dark:bg-emerald-900/30 border-l-4 border-emerald-500 p-4 rounded-r shadow-md animate-in slide-in-from-top-4 fade-in duration-300 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="bg-emerald-200 dark:bg-emerald-800 p-2 rounded-full">
                    <Check size={20} className="text-emerald-700 dark:text-emerald-300" />
                </div>
                <div>
                    <h3 className="font-bold text-emerald-800 dark:text-emerald-200">¡Actividad Registrada Correctamente!</h3>
                    <p className="text-sm text-emerald-700 dark:text-emerald-300">
                        Has sumado <span className="font-bold">{successData.floors} pisos</span> y <span className="font-bold">{successData.solar} minutos</span> a tu saldo disponible.
                    </p>
                </div>
            </div>
            <button onClick={() => setShowSuccessBanner(false)} className="text-emerald-600 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-200">
                <span className="sr-only">Cerrar</span>
                <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </button>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl md:text-4xl font-black text-text-light dark:text-white tracking-tight">
            Reporte de Actividad
            </h1>
            <p className="text-text-gray dark:text-gray-400 mt-1">
                Desglose detallado de tu impacto semanal en el campus.
            </p>
        </div>
        
        {/* Period Selector */}
        <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-lg flex text-sm font-medium w-fit">
            {[
                { id: '7d', label: 'Esta Semana' },
                { id: '30d', label: 'Este Mes' },
            ].map(p => (
                <button
                    key={p.id}
                    onClick={() => setPeriod(p.id)}
                    className={`
                        px-4 py-2 rounded-md transition-all shadow-sm
                        ${period === p.id 
                            ? 'bg-white dark:bg-gray-700 text-text-light dark:text-white font-bold' 
                            : 'text-gray-500 dark:text-gray-400 hover:text-text-light dark:hover:text-white'
                        }
                    `}
                >
                    {p.label}
                </button>
            ))}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
            title="Total Pisos" 
            value={totalFloors} 
            unit="pisos" 
            icon={TrendingUp}
            color="bg-blue-500 text-blue-500"
        />
        <StatCard 
            title="Calorías" 
            value={totalCalories} 
            unit="kcal" 
            icon={Activity}
            color="bg-orange-500 text-orange-500"
        />
        <StatCard 
            title="Generado" 
            value={totalEarned} 
            unit="min" 
            icon={Zap}
            color="bg-yellow-500 text-yellow-600"
        />
        <StatCard 
            title="Saldo Disponible" 
            value={totalAvailable} 
            unit="min" 
            icon={Battery}
            color="bg-emerald-500 text-emerald-600"
        />
      </div>

      {/* Info Box */}
      <div className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border border-emerald-100 dark:border-emerald-800 p-6 rounded-xl flex items-start gap-4">
        <div className="bg-emerald-100 dark:bg-emerald-800 p-2 rounded-full shrink-0">
            <Leaf className="text-emerald-600 dark:text-emerald-300" size={24} />
        </div>
        <div>
            <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-1">Impacto de la Carga Inalámbrica</h4>
            <p className="text-sm text-emerald-700 dark:text-emerald-300/80 leading-relaxed">
                Cada piso que subes te otorga <strong>5 minutos</strong> de carga inalámbrica gratuita en el salón. Tienes <strong>{totalAvailable} minutos disponibles</strong> para usar cuando lo necesites.
            </p>
        </div>
      </div>

      {/* Main Data Table */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-gray-100 dark:border-gray-800">
            <h2 className="text-lg font-bold text-text-light dark:text-white">Registro de Cursos y Consumo</h2>
        </div>
        
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-800/50">
                    <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Día</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Curso</th>
                        <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Piso</th>
                        <th className="px-6 py-4 text-center text-xs font-bold text-yellow-600 dark:text-yellow-500 uppercase tracking-wider">
                             Generación Solar
                        </th>
                        <th className="px-6 py-4 text-center text-xs font-bold text-emerald-600 dark:text-emerald-500 uppercase tracking-wider">
                             Estado de Carga
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {data.map((row, index) => (
                        <tr key={row.id || index} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                            <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white whitespace-nowrap">
                                {row.day}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex flex-col">
                                    <span className="text-sm text-gray-700 dark:text-gray-200 font-medium">{row.course}</span>
                                    <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 w-fit px-2 py-0.5 rounded mt-0.5">{row.type}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-center font-bold text-blue-600 dark:text-blue-400">
                                {row.floor}
                            </td>
                            <td className="px-6 py-4 text-center">
                                <span className="inline-flex items-center gap-1 font-bold text-yellow-600 dark:text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 px-3 py-1 rounded-full text-sm">
                                    <Zap size={14} fill="currentColor" />
                                    +{row.wirelessEarned} min
                                </span>
                            </td>
                            <td className="px-6 py-4 text-center">
                                {row.wirelessUsed > 0 ? (
                                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-100 dark:border-blue-800">
                                        <BatteryCharging size={14} />
                                        <span>Canjeado</span>
                                    </div>
                                ) : (
                                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800">
                                        <CheckCircle2 size={14} />
                                        <span>Disponible</span>
                                    </div>
                                )}
                            </td>
                        </tr>
                    ))}
                    {/* Totals Row */}
                    <tr className="bg-gray-50 dark:bg-gray-800/50 font-bold border-t-2 border-gray-200 dark:border-gray-700">
                        <td className="px-6 py-4 text-sm text-gray-900 dark:text-white" colSpan={2}>
                            TOTAL SEMANAL
                        </td>
                        <td className="px-6 py-4 text-sm text-center text-blue-700 dark:text-blue-300">
                            {totalFloors}
                        </td>
                        <td className="px-6 py-4 text-sm text-center text-yellow-700 dark:text-yellow-400">
                            {totalEarned} min
                        </td>
                        <td className="px-6 py-4 text-sm text-center text-emerald-700 dark:text-emerald-400">
                            {totalAvailable} min disp.
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
      </div>

      {/* NEW: Wireless Usage History Table */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3">
             <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
                <Clock size={20} />
             </div>
            <h2 className="text-lg font-bold text-text-light dark:text-white">Historial de Uso de Carga Inalámbrica</h2>
        </div>
        
        {usageHistory.length > 0 ? (
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-800/50">
                    <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Fecha</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Ubicación (Curso)</th>
                        <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Tiempo Consumido</th>
                        <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Estado</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {usageHistory.map((row, index) => (
                        <tr key={`usage-${row.id || index}`} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                            <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                                {row.day}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">
                                {row.course}
                            </td>
                            <td className="px-6 py-4 text-center text-sm font-bold text-blue-600 dark:text-blue-400">
                                {row.wirelessUsed} min
                            </td>
                            <td className="px-6 py-4 text-center">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                                    Completado
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        ) : (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                <p>Aún no has canjeado tus minutos de carga inalámbrica.</p>
            </div>
        )}
      </div>

    </div>
  );
};

export default Statistics;
