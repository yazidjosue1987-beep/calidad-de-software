import React from 'react';
import { Medal } from 'lucide-react';

const Leaderboard: React.FC = () => {
  const users = [
    { rank: 1, name: "Olivia Chen", score: "12,450", color: "text-yellow-500", bg: "bg-yellow-50/50" },
    { rank: 2, name: "Benjamin Carter", score: "12,300", color: "text-gray-400", bg: "bg-gray-50/50" },
    { rank: 3, name: "Sophia Rodriguez", score: "12,110", color: "text-orange-400", bg: "bg-orange-50/50" },
    { rank: 4, name: "Liam Goldberg", score: "11,980" },
    { rank: 5, name: "Ava Nguyen", score: "11,500" },
    { rank: 6, name: "Noah Patel", score: "11,450" },
    { rank: 7, name: "Isabella Kim", score: "11,320" },
    { rank: 8, name: "Mason Williams", score: "11,100" },
    { rank: 9, name: "Emma Johnson", score: "10,950" },
    { rank: 10, name: "Lucas Brown", score: "10,880" },
    { rank: 11, name: "Mia Garcia", score: "10,500" },
    { rank: 12, name: "Bruno Ramos (Tú)", score: "10,450", isUser: true },
    { rank: 13, name: "Evelyn Martinez", score: "10,300" },
    { rank: 14, name: "James Lee", score: "10,210" },
    { rank: 15, name: "Harper Davis", score: "10,100" },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-black text-text-light dark:text-white tracking-tight mb-2">
          Clasificación Global
        </h1>
        <p className="text-text-gray dark:text-primary/70">
          Los 50 mejores escaladores del campus
        </p>
      </div>

      <div className="pt-4">
        <h2 className="text-2xl font-bold text-text-light dark:text-white mb-4">Tu Posición</h2>
        
        {/* User Card */}
        <div className="flex flex-col md:flex-row items-stretch gap-6 p-6 rounded-xl bg-green-50/80 dark:bg-primary/10 border-2 border-primary shadow-[0_0_15px_rgba(19,236,19,0.15)]">
            <div className="flex-1 flex flex-col justify-center gap-4">
                <div>
                    <p className="text-3xl font-bold text-primary mb-1">#12</p>
                    <p className="text-xl font-bold text-text-light dark:text-white">Bruno Ramos</p>
                    <p className="text-sm text-text-gray dark:text-gray-300 mt-1">¡Estás a 430 pisos del top 10!</p>
                </div>
                <button className="px-6 py-2 bg-primary hover:bg-primary-dark text-text-light font-bold rounded-lg w-fit transition-colors">
                    Ver mis estadísticas
                </button>
            </div>
            <div className="flex-1 min-h-[160px] rounded-lg bg-cover bg-center overflow-hidden" style={{backgroundImage: 'url(https://picsum.photos/seed/greenwave/600/300)'}}>
                <div className="w-full h-full bg-gradient-to-r from-primary/20 to-transparent"></div>
            </div>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
                    <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-500 dark:text-gray-400 w-24">Puesto</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-500 dark:text-gray-400">Jugador</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-500 dark:text-gray-400 w-40">Pisos Totales</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {users.map((user) => (
                        <tr 
                            key={user.rank} 
                            className={`
                                group transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50
                                ${user.isUser ? 'bg-primary/10 dark:bg-primary/20' : user.bg || ''}
                            `}
                        >
                            <td className={`px-6 py-4 text-sm font-medium ${user.isUser ? 'text-primary font-bold' : 'text-gray-500 dark:text-gray-400'}`}>
                                {user.rank}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <span className={`text-sm font-medium ${user.isUser ? 'font-bold text-text-light dark:text-white' : 'text-gray-700 dark:text-gray-200'}`}>
                                        {user.name}
                                    </span>
                                    {user.rank <= 3 && (
                                        <Medal size={18} className={user.color} fill="currentColor" />
                                    )}
                                </div>
                            </td>
                            <td className={`px-6 py-4 text-sm font-bold ${user.isUser ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`}>
                                {user.score}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;