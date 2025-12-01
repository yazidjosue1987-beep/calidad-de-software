
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Mail, Lock, ArrowLeft, Info } from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Mock validation based on prompt instructions
    if (email === 'bramoslaja87@ucvvirtual.edu.pe' && password === '123456') {
      navigate('/app/dashboard');
    } else {
      setError('Credenciales incorrectas. Por favor intenta de nuevo.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-white to-green-100 dark:from-emerald-950 dark:via-gray-900 dark:to-green-950 font-display flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-[#102210] rounded-2xl shadow-2xl border border-emerald-100 dark:border-emerald-900 overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-b from-emerald-50/50 to-transparent p-8 text-center border-b border-gray-50 dark:border-gray-800">
          <div className="inline-flex items-center justify-center size-16 rounded-full bg-white dark:bg-[#162e16] text-primary shadow-md mb-4 ring-4 ring-emerald-100 dark:ring-emerald-900">
            <Leaf size={32} />
          </div>
          <h1 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Campus UCV</h1>
          <p className="text-slate-500 dark:text-gray-400 mt-2 text-sm font-medium">Inicia sesión para acceder al sistema</p>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm p-3 rounded-lg border border-red-100 dark:border-red-900/30 flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
                <Info size={16} />
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-gray-300 mb-2">
                Correo Electrónico
              </label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-12 pl-10 pr-4 rounded-lg bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  placeholder="Ej: bramoslaja87@ucvvirtual.edu.pe"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-gray-300 mb-2">
                Contraseña
              </label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-12 pl-10 pr-4 rounded-lg bg-slate-50 dark:bg-gray-900 border border-slate-200 dark:border-gray-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  placeholder="Ingresa tu contraseña"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full h-12 mt-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-lg transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 hover:shadow-emerald-500/20"
            >
              Iniciar Sesión
            </button>
          </form>

          {/* Helper Data */}
          <div className="mt-8 p-4 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-lg border border-emerald-100 dark:border-emerald-800 text-sm text-slate-600 dark:text-slate-400">
            <p className="font-bold flex items-center gap-2 mb-2 text-slate-800 dark:text-slate-200">
              <Info size={16} className="text-emerald-600" />
              Datos de prueba:
            </p>
            <div className="space-y-1 pl-6">
                <p><strong>Correo:</strong> bramoslaja87@ucvvirtual.edu.pe</p>
                <p><strong>Contraseña:</strong> 123456</p>
            </div>
          </div>

          <div className="mt-6 text-center">
             <button 
                onClick={() => navigate('/')}
                className="text-slate-500 hover:text-emerald-600 transition-colors text-sm font-medium flex items-center justify-center gap-2"
             >
                <ArrowLeft size={16} />
                Regresar al inicio
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
