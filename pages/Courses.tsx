import React from 'react';
import { PlusCircle, Calendar, Edit, Trash2, Clock, History } from 'lucide-react';

const Courses: React.FC = () => {
  const courses = [
    {
        id: 1,
        title: "Constitución y Derechos Humanos",
        type: "Teórico",
        schedule: "Lun, 14:00 - 16:00",
        location: "Piso: 3",
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=500",
    },
    {
        id: 2,
        title: "Gestión de Proyectos",
        type: "Teórico",
        schedule: "Mar, 13:30 - 16:00",
        location: "Piso: 2",
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=500",
    },
    {
        id: 3,
        title: "Gestión de Proyectos - Práctica",
        type: "Práctico",
        schedule: "Mar, 16:30 - 18:30",
        location: "Piso: 2",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=500",
    },
    {
        id: 4,
        title: "Risk and Security of Information",
        type: "Teórico",
        schedule: "Mié, 14:00 - 16:00",
        location: "Piso: 4",
        image: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&q=80&w=500",
    },
    {
        id: 5,
        title: "Risk and Security - Laboratorio",
        type: "Laboratorio",
        schedule: "Mié, 16:30 - 18:30",
        location: "Piso: 5",
        image: "https://images.unsplash.com/photo-1558494949-ef526b0042a0?auto=format&fit=crop&q=80&w=500",
    },
    {
        id: 6,
        title: "Calidad de Software",
        type: "Teórico",
        schedule: "Jue, 14:00 - 16:00",
        location: "Piso: 2",
        image: "https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?auto=format&fit=crop&q=80&w=500",
    },
    {
        id: 7,
        title: "Calidad de Software - Práctica",
        type: "Práctico",
        schedule: "Jue, 16:30 - 18:30",
        location: "Piso: 2",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=500",
    },
    {
        id: 8,
        title: "Gestión de Internet de las Cosas",
        type: "Teórico",
        schedule: "Vie, 14:00 - 16:00",
        location: "Piso: 3",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=500",
    },
    {
        id: 9,
        title: "Gestión de IoT - Práctica",
        type: "Práctico",
        schedule: "Vie, 16:30 - 18:30",
        location: "Piso: 3",
        image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=500",
    },
    {
        id: 10,
        title: "Tutoría VII Proyecto Profesional",
        type: "Teórico",
        schedule: "Sáb, 10:00 - 12:00",
        location: "Piso: 1",
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=500",
    },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl md:text-4xl font-black text-text-light dark:text-white tracking-tight mb-2">
            Gestiona tus Cursos
            </h1>
            <p className="text-text-gray dark:text-gray-400">
            Añade, edita y gestiona tu horario académico para el semestre.
            </p>
        </div>
        <button className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-text-light font-bold px-5 py-3 rounded-lg transition-colors shadow-sm">
            <PlusCircle size={20} />
            <span>Añadir Nuevo Curso</span>
        </button>
      </div>

      <div>
        <h2 className="text-xl font-bold text-text-light dark:text-white mb-6">Mis Cursos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map(course => (
                <div key={course.id} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-lg font-bold text-text-light dark:text-white leading-tight">{course.title}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{course.type}</p>
                        </div>
                        <div className="flex gap-1">
                            <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md text-gray-500 hover:text-primary transition-colors">
                                <Edit size={18} />
                            </button>
                            <button className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md text-gray-500 hover:text-red-500 transition-colors">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                    
                    <div className="w-full aspect-video rounded-lg overflow-hidden bg-gray-100">
                        <img src={course.image} alt={course.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    </div>

                    <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                            <Calendar size={16} />
                            <span className="font-medium">{course.schedule}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                            <span className="font-bold">{course.location}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-text-light dark:text-white mb-6">Cursos Completados</h2>
        <div className="flex flex-col items-center justify-center gap-4 py-16 px-4 bg-gray-50 dark:bg-gray-900/50 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl text-center">
            <div className="size-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
                <Clock size={32} />
            </div>
            <div className="max-w-md space-y-2">
                <h3 className="text-lg font-bold text-text-light dark:text-white">Aún no hay cursos completados</h3>
                <p className="text-gray-500 text-sm">
                    Tus cursos pasados aparecerán aquí. Por ahora, concéntrate en tu horario actual y ¡sigue con el buen trabajo!
                </p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-text-light dark:text-white hover:bg-primary/20 rounded-lg font-bold text-sm transition-colors mt-2">
                <History size={18} />
                <span>Ver Historial</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default Courses;