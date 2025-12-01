import React from 'react';
import { Edit2, Shield, User } from 'lucide-react';

const Profile: React.FC = () => {
  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-black text-text-light dark:text-white tracking-tight mb-2">
          Mi Perfil
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Col: Avatar & Stats */}
        <div className="md:col-span-1 flex flex-col gap-6">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-xl border border-gray-200 dark:border-gray-800 flex flex-col items-center text-center gap-4">
                <div className="relative">
                    <div className="size-32 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-lg">
                        <img src="https://picsum.photos/seed/bruno/400/400" alt="Bruno Ramos" className="w-full h-full object-cover" />
                    </div>
                    <button className="absolute bottom-0 right-0 p-2 bg-primary text-text-light rounded-full hover:bg-primary-dark transition-colors shadow-sm">
                        <Edit2 size={16} />
                    </button>
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-text-light dark:text-white">Bruno Ramos</h2>
                    <p className="text-primary font-medium">Explorador Nivel 15</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-200 dark:border-gray-800">
                <div className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-100 dark:border-gray-800 text-center">
                    <span className="text-3xl font-bold text-text-light dark:text-white mb-1">1,250</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wide">Eco Puntos</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-100 dark:border-gray-800 text-center">
                    <span className="text-3xl font-bold text-text-light dark:text-white mb-1">8</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wide">Logros</span>
                </div>
            </div>
        </div>

        {/* Right Col: Details */}
        <div className="md:col-span-2 flex flex-col gap-6">
            {/* Personal Details */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-text-light dark:text-white flex items-center gap-2">
                        <User size={20} className="text-primary" />
                        Detalles Personales
                    </h2>
                    <button className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm font-bold">
                        <Edit2 size={14} />
                        <span>Editar</span>
                    </button>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Nombre Completo</label>
                        <p className="text-base font-medium text-text-light dark:text-white">Bruno Ramos</p>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Carrera/Especialidad</label>
                        <p className="text-base font-medium text-text-light dark:text-white">Ingeniería de Sistemas</p>
                    </div>
                    <div className="flex flex-col gap-1 sm:col-span-2">
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Correo Electrónico</label>
                        <p className="text-base font-medium text-text-light dark:text-white">bramos@ucvvirtual.edu.pe</p>
                    </div>
                </div>
            </div>

            {/* Account Info */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
                <h2 className="text-xl font-bold text-text-light dark:text-white mb-6">Información de la Cuenta</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Estado de la Cuenta</label>
                        <div>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                                Verificado
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Fecha de Registro</label>
                        <p className="text-base font-medium text-text-light dark:text-white">12 de octubre de 2023</p>
                    </div>
                </div>
            </div>

            {/* Security */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
                <h2 className="text-xl font-bold text-text-light dark:text-white mb-6 flex items-center gap-2">
                    <Shield size={20} className="text-primary" />
                    Seguridad
                </h2>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium text-text-light dark:text-white">Contraseña</p>
                        <p className="text-sm text-gray-500">Último cambio hace 3 meses</p>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 transition-colors text-sm font-bold">
                        Cambiar Contraseña
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;