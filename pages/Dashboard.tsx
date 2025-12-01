
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Zap, TrendingUp, Calendar, Lock, CheckCircle2, BatteryCharging, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Mock Database of Courses matching the SQL structure
// Includes Name, Type (Teoria/Practica), and specific Floor
const COURSES_DB = [
  { id: 1, name: "Constitución y Derechos Humanos", type: "Teoría", floor: 3, duration: 120 },
  { id: 2, name: "Gestión de Proyectos", type: "Teoría", floor: 2, duration: 150 },
  { id: 3, name: "Gestión de Proyectos", type: "Práctica", floor: 2, duration: 120 },
  { id: 4, name: "Risk and Security of Information", type: "Teoría", floor: 4, duration: 120 },
  { id: 5, name: "Risk and Security of Information", type: "Laboratorio", floor: 5, duration: 120 }, // Different floor
  { id: 6, name: "Calidad de Software", type: "Teoría", floor: 2, duration: 120 },
  { id: 7, name: "Calidad de Software", type: "Práctica", floor: 2, duration: 120 },
  { id: 8, name: "Gestión de Internet de las Cosas", type: "Teoría", floor: 3, duration: 120 },
  { id: 9, name: "Gestión de Internet de las Cosas", type: "Práctica", floor: 3, duration: 120 },
  { id: 10, name: "Tutoría VII Proyecto Profesional", type: "Teoría", floor: 1, duration: 120 },
];

// Initial mock history to populate LS if empty
const INITIAL_HISTORY = [
    { id: 101, day: "Lunes", course: "Constitución y Derechos Humanos", type: "Teoría", floor: 3, calories: 45, wirelessEarned: 15, wirelessUsed: 15, timestamp: Date.now() - 86400000 * 2 }
];

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  // Date State
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(today);
  
  // Stats State
  const [dailyFloors, setDailyFloors] = useState(0);
  const [dailySolar, setDailySolar] = useState(0);
  const floorGoal = 20;
  const solarGoal = 30;

  // Form State
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [pisos, setPisos] = useState("");
  const [tiempoSolar, setTiempoSolar] = useState("");
  const [usedCharge, setUsedCharge] = useState(false);
  const [observaciones, setObservaciones] = useState("");

  // Load stats from LS on mount
  useEffect(() => {
    const stored = localStorage.getItem('activityHistory');
    let history = [];
    if (stored) {
        history = JSON.parse(stored);
    } else {
        history = INITIAL_HISTORY;
        localStorage.setItem('activityHistory', JSON.stringify(INITIAL_HISTORY));
    }

    // Filter for "Today" (mocking today as same day for demo simplicity or check date)
    // For this demo, let's just calc totals of what we added in this session or show static start + additions
    // Better: Filter by actual date string match
    const todayStr = new Date().toLocaleDateString();
    
    const todayStats = history.filter((h: any) => new Date(h.timestamp).toLocaleDateString() === todayStr)
                              .reduce((acc: any, curr: any) => ({
                                floors: acc.floors + curr.floor,
                                solar: acc.solar + curr.wirelessEarned
                              }), { floors: 0, solar: 0 });
    
    // Set defaults (10 and 60) + any new additions from today
    setDailyFloors(10 + todayStats.floors); 
    setDailySolar(60 + todayStats.solar);

  }, []);

  // Calendar Logic
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const currentDay = today.getDate();
  
  const monthName = currentDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
  const startDayOfWeek = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay(); // 0 = Sun

  // Handle Course Selection -> Auto-fill Data
  const handleCourseChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const courseId = e.target.value;
    setSelectedCourseId(courseId);
    setUsedCharge(false); // Reset usage toggle

    if (courseId) {
      const course = COURSES_DB.find(c => c.id === Number(courseId));
      if (course) {
        // Automatic Calculation Logic
        // Floors: Assuming you go up to the floor. 
        setPisos(course.floor.toString());
        // Solar Time: 5 minutes per floor (Requested Rule)
        setTiempoSolar((course.floor * 5).toString());
      }
    } else {
      setPisos("");
      setTiempoSolar("");
    }
  };

  const handleConfirmRegistration = () => {
    if (!selectedCourseId) return;

    const course = COURSES_DB.find(c => c.id === Number(selectedCourseId));
    if (!course) return;

    const floorVal = parseInt(pisos) || 0;
    const solarVal = parseInt(tiempoSolar) || 0;
    // Estimate calories: ~15 cal per floor (rough estimate)
    const caloriesVal = floorVal * 15; 

    const newRecord = {
        id: Date.now(), // simple unique id
        day: new Date().toLocaleDateString('es-ES', { weekday: 'long' }).replace(/^\w/, c => c.toUpperCase()),
        course: course.name,
        type: course.type,
        floor: floorVal,
        calories: caloriesVal,
        wirelessEarned: solarVal,
        wirelessUsed: usedCharge ? solarVal : 0, // Consumed full amount if checked, else 0
        timestamp: Date.now(),
        observation: observaciones
    };

    // Save to LS
    const stored = localStorage.getItem('activityHistory');
    const history = stored ? JSON.parse(stored) : INITIAL_HISTORY;
    const updatedHistory = [newRecord, ...history];
    localStorage.setItem('activityHistory', JSON.stringify(updatedHistory));

    // Redirect to Statistics immediately with success state
    navigate('/app/statistics', { 
        state: { 
            success: true, 
            floors: floorVal, 
            solar: solarVal 
        } 
    });
  };

  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  // Calculate widths for progress bars
  const floorProgress = Math.min((dailyFloors / floorGoal) * 100, 100);
  const solarProgress = Math.min((dailySolar / solarGoal) * 100, 100);

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-black text-text-light dark:text-white tracking-tight mb-2">
          Registra tu Actividad Diaria
        </h1>
        <p className="text-text-gray dark:text-gray-400">
          Selecciona tu clase y el sistema calculará tu impacto automáticamente.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Calendar & Form */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Calendar Widget */}
          <div className="bg-white dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <p className="text-lg font-bold text-text-light dark:text-white mb-4">Fecha Actual:</p>
            
            <div className="flex flex-col items-center">
                <div className="flex items-center justify-between w-full max-w-sm mb-4">
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                        <ChevronLeft size={24} />
                    </button>
                    <span className="font-bold text-lg capitalize">{capitalize(monthName)}</span>
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                        <ChevronRight size={24} />
                    </button>
                </div>

                <div className="grid grid-cols-7 gap-2 w-full max-w-sm text-center">
                    {['D', 'L', 'M', 'X', 'J', 'V', 'S'].map(d => (
                        <div key={d} className="text-xs font-bold text-gray-400 py-2">{d}</div>
                    ))}
                    
                    {/* Empty slots for start of month alignment */}
                    {Array.from({ length: startDayOfWeek }).map((_, i) => (
                        <div key={`empty-${i}`} />
                    ))}

                    {days.map(day => (
                        <div 
                            key={day}
                            className={`
                                h-10 w-10 mx-auto flex items-center justify-center rounded-full text-sm font-medium transition-all cursor-default
                                ${day === currentDay 
                                    ? 'bg-primary text-text-light font-bold shadow-md transform scale-105 ring-2 ring-primary-dark' 
                                    : 'text-text-light dark:text-gray-300'
                                }
                            `}
                        >
                            {day}
                        </div>
                    ))}
                </div>
            </div>
          </div>

          {/* Activity Form */}
          <div className="bg-white dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col gap-6 relative overflow-hidden">
            {/* Background decoration for automation */}
            {selectedCourseId && (
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                    <Zap size={100} className="text-primary" />
                </div>
            )}

            <div className="flex flex-col gap-2">
                <span className="font-medium text-text-light dark:text-gray-200 flex items-center gap-2">
                    <Calendar size={18} className="text-primary" />
                    Selecciona tu clase de hoy
                </span>
                <div className="relative">
                    <select 
                        className="w-full h-14 pl-4 pr-10 rounded-lg bg-background-light dark:bg-gray-900 border border-green-200 dark:border-gray-600 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none cursor-pointer text-sm md:text-base"
                        value={selectedCourseId}
                        onChange={handleCourseChange}
                    >
                        <option value="">-- Seleccionar Curso --</option>
                        {COURSES_DB.map(c => (
                            <option key={c.id} value={c.id}>
                                {c.name} - {c.type} (Piso {c.floor})
                            </option>
                        ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                        <ChevronRight size={20} className="rotate-90" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="flex flex-col gap-2 opacity-90">
                    <span className="font-medium text-text-light dark:text-gray-200 flex items-center gap-2">
                        Pisos Subidos
                        {selectedCourseId && <span className="text-xs text-primary font-bold bg-primary/10 px-2 py-0.5 rounded-full">Automático</span>}
                    </span>
                    <div className="relative">
                        <input 
                            type="text" 
                            readOnly
                            className={`w-full h-14 pl-4 pr-16 rounded-lg border outline-none transition-all font-bold text-lg
                                ${selectedCourseId 
                                    ? 'bg-green-50 dark:bg-green-900/20 border-primary text-primary' 
                                    : 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400'
                                }
                            `}
                            placeholder="--"
                            value={pisos}
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500">pisos</span>
                        {selectedCourseId && <CheckCircle2 size={18} className="absolute right-16 top-1/2 -translate-y-1/2 text-primary" />}
                    </div>
                </label>
                <label className="flex flex-col gap-2 opacity-90">
                    <span className="font-medium text-text-light dark:text-gray-200 flex items-center gap-2">
                        Carga Ganada (5 min/piso)
                        {selectedCourseId && <span className="text-xs text-primary font-bold bg-primary/10 px-2 py-0.5 rounded-full">Automático</span>}
                    </span>
                    <div className="relative">
                        <input 
                            type="text" 
                            readOnly
                            className={`w-full h-14 pl-4 pr-20 rounded-lg border outline-none transition-all font-bold text-lg
                                ${selectedCourseId 
                                    ? 'bg-green-50 dark:bg-green-900/20 border-primary text-primary' 
                                    : 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400'
                                }
                            `}
                            placeholder="--"
                            value={tiempoSolar}
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500">minutos</span>
                        {selectedCourseId && <CheckCircle2 size={18} className="absolute right-20 top-1/2 -translate-y-1/2 text-primary" />}
                    </div>
                </label>
            </div>
            
            {/* Charge Usage Toggle */}
            <div className={`
                p-4 rounded-lg border transition-all duration-300
                ${selectedCourseId 
                    ? 'bg-green-50/50 dark:bg-green-900/10 border-green-100 dark:border-green-800/30 opacity-100' 
                    : 'bg-gray-50 dark:bg-gray-800 border-gray-100 dark:border-gray-700 opacity-50 pointer-events-none'
                }
            `}>
                <label className="flex items-center gap-3 cursor-pointer">
                    <div className={`
                        w-6 h-6 rounded border flex items-center justify-center transition-colors
                        ${usedCharge 
                            ? 'bg-primary border-primary text-white' 
                            : 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600'
                        }
                    `}>
                        {usedCharge && <CheckCircle2 size={16} />}
                    </div>
                    <input 
                        type="checkbox" 
                        className="hidden" 
                        checked={usedCharge} 
                        onChange={(e) => setUsedCharge(e.target.checked)}
                        disabled={!selectedCourseId}
                    />
                    <div className="flex items-center gap-2">
                        <BatteryCharging size={20} className={usedCharge ? 'text-primary' : 'text-gray-400'} />
                        <span className="font-medium text-text-light dark:text-gray-200">
                            ¿Utilizaste la carga inalámbrica en el salón?
                        </span>
                    </div>
                </label>
            </div>

            <label className="flex flex-col gap-2">
                <span className="font-medium text-text-light dark:text-gray-200">Observaciones Personales (Opcional)</span>
                <textarea 
                    className="w-full min-h-[100px] p-4 rounded-lg bg-background-light dark:bg-gray-900 border border-green-200 dark:border-gray-600 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-y"
                    placeholder="¿Cómo te sentiste hoy? ¿Algún avistamiento interesante?"
                    value={observaciones}
                    onChange={(e) => setObservaciones(e.target.value)}
                ></textarea>
            </label>

            <button 
                onClick={handleConfirmRegistration}
                disabled={!selectedCourseId}
                className={`
                    w-full h-14 font-bold text-lg rounded-lg transition-all shadow-sm mt-2 flex items-center justify-center gap-2 active:scale-[0.98]
                    ${selectedCourseId 
                        ? 'bg-primary hover:bg-primary-dark text-text-light cursor-pointer' 
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                    }
                `}
            >
                {selectedCourseId ? 'Confirmar Registro' : 'Selecciona un curso primero'}
            </button>
          </div>
        </div>

        {/* Right Column: Progress & Achievements */}
        <div className="lg:col-span-1 flex flex-col gap-6">
            
            {/* Daily Progress */}
            <div className="bg-white dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <h3 className="text-lg font-bold text-text-light dark:text-white mb-6">Progreso de Hoy</h3>
                
                <div className="space-y-6">
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm font-medium">
                            <span className="text-text-light dark:text-gray-200">Meta de Pisos</span>
                            <span className="text-text-gray dark:text-gray-400">{dailyFloors} / {floorGoal} pisos</span>
                        </div>
                        <div className="h-3 w-full rounded-full bg-primary/20 overflow-hidden">
                            <div 
                                className="h-3 rounded-full bg-primary transition-all duration-1000 ease-out"
                                style={{ width: `${floorProgress}%` }}
                            ></div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm font-medium">
                            <span className="text-text-light dark:text-gray-200">Carga Solar</span>
                            <span className="text-text-gray dark:text-gray-400">{dailySolar} / {solarGoal} mins</span>
                        </div>
                        <div className="h-3 w-full rounded-full bg-primary/20 overflow-hidden">
                            <div 
                                className="h-3 rounded-full bg-primary transition-all duration-1000 ease-out"
                                style={{ width: `${solarProgress}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Achievements */}
            <div className="bg-white dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <h3 className="text-lg font-bold text-text-light dark:text-white mb-6">Logros Recientes</h3>
                
                <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col items-center gap-2 text-center">
                        <div className="flex items-center justify-center size-16 rounded-full bg-yellow-400/20 text-yellow-600">
                            <Zap size={32} fill="currentColor" />
                        </div>
                        <p className="text-xs font-medium text-text-gray dark:text-gray-400">Iniciador Solar</p>
                    </div>

                    <div className="flex flex-col items-center gap-2 text-center">
                        <div className="flex items-center justify-center size-16 rounded-full bg-blue-400/20 text-blue-600">
                            <TrendingUp size={32} />
                        </div>
                        <p className="text-xs font-medium text-text-gray dark:text-gray-400">Escalador</p>
                    </div>

                    <div className="flex flex-col items-center gap-2 text-center">
                        <div className="flex items-center justify-center size-16 rounded-full bg-green-400/20 text-green-600">
                            <Calendar size={32} />
                        </div>
                        <p className="text-xs font-medium text-text-gray dark:text-gray-400">Racha Semanal</p>
                    </div>
                    
                    <div className="flex flex-col items-center gap-2 text-center opacity-50">
                        <div className="flex items-center justify-center size-16 rounded-full bg-gray-400/20 text-gray-500">
                            <Lock size={32} />
                        </div>
                        <p className="text-xs font-medium text-text-gray dark:text-gray-400">Eco-Guerrero</p>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
