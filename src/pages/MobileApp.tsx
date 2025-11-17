import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import MissionCard from '../components/MissionCard';
import ChatSection from '../components/ChatSection';

interface Mission {
  id: string;
  titre: string;
  date: string;
  heure: string;
  adresse: string;
  duree: string;
  distance: string;
  type: string;
  image: string;
  statut: 'disponible' | 'acceptee' | 'refusee';
}

const MobileApp: React.FC = () => {
  const [missions, setMissions] = useState<Mission[]>([
    {
      id: '1',
      titre: 'Mariage - Château de Versailles',
      date: '15 Juin 2024',
      heure: '18:00 - 23:00',
      adresse: 'Château de Versailles, 78000 Versailles',
      duree: '5 heures',
      distance: '12 km',
      type: 'Mariage',
      image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&h=600&fit=crop',
      statut: 'disponible'
    },
    {
      id: '2',
      titre: 'Cocktail d\'entreprise - Tour Eiffel',
      date: '20 Juin 2024',
      heure: '19:00 - 22:00',
      adresse: 'Tour Eiffel, 75007 Paris',
      duree: '3 heures',
      distance: '8 km',
      type: 'Entreprise',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop',
      statut: 'disponible'
    },
    {
      id: '3',
      titre: 'Anniversaire - Restaurant gastronomique',
      date: '25 Juin 2024',
      heure: '20:00 - 00:00',
      adresse: '15 Rue de la Paix, 75002 Paris',
      duree: '4 heures',
      distance: '5 km',
      type: 'Privé',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop',
      statut: 'disponible'
    },
    {
      id: '4',
      titre: 'Séminaire - Centre de conférence',
      date: '28 Juin 2024',
      heure: '09:00 - 17:00',
      adresse: 'Parc des Expositions, 75015 Paris',
      duree: '8 heures',
      distance: '15 km',
      type: 'Séminaire',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop',
      statut: 'disponible'
    }
  ]);

  const [filter, setFilter] = useState<string>('toutes');

  const handleAccept = (id: string) => {
    setMissions(missions.map(mission => 
      mission.id === id ? { ...mission, statut: 'acceptee' as const } : mission
    ));
  };

  const handleRefuse = (id: string) => {
    setMissions(missions.map(mission => 
      mission.id === id ? { ...mission, statut: 'refusee' as const } : mission
    ));
  };

  const filteredMissions = filter === 'toutes' 
    ? missions 
    : missions.filter(m => m.type.toLowerCase() === filter.toLowerCase());

  const stats = {
    total: missions.length,
    acceptees: missions.filter(m => m.statut === 'acceptee').length,
    disponibles: missions.filter(m => m.statut === 'disponible').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E0F7FA] via-white to-[#E8F5E9]">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Missions disponibles</h2>
          <p className="text-gray-600">Découvrez les événements qui vous attendent</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl p-5 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total</p>
                <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl p-5 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Acceptées</p>
                <p className="text-3xl font-bold text-[#40E0D0]">{stats.acceptees}</p>
              </div>
              <div className="w-12 h-12 bg-[#40E0D0] rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl p-5 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Disponibles</p>
                <p className="text-3xl font-bold text-[#FFA500]">{stats.disponibles}</p>
              </div>
              <div className="w-12 h-12 bg-[#FFA500] rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="mb-6">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {['toutes', 'Mariage', 'Entreprise', 'Privé', 'Séminaire'].map((type) => (
              <motion.button
                key={type}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(type)}
                className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap ${
                  filter === type
                    ? 'bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white shadow-lg'
                    : 'bg-white text-gray-700 shadow'
                }`}
              >
                {type === 'toutes' ? 'Toutes' : type}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredMissions.length > 0 ? (
            filteredMissions.map((mission, index) => (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <MissionCard
                  mission={mission}
                  onAccept={handleAccept}
                  onRefuse={handleRefuse}
                />
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-gray-500 text-lg">Aucune mission disponible pour ce filtre</p>
            </motion.div>
          )}
        </div>
      </div>

      <ChatSection />
    </div>
  );
};

export default MobileApp;
