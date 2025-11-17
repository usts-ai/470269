import React, { useState } from 'react';
import { motion } from 'framer-motion';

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

interface MissionCardProps {
  mission: Mission;
  onAccept: (id: string) => void;
  onRefuse: (id: string) => void;
}

const MissionCard: React.FC<MissionCardProps> = ({ mission, onAccept, onRefuse }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAccepted, setIsAccepted] = useState(mission.statut === 'acceptee');

  const handleAccept = () => {
    setIsAccepted(true);
    onAccept(mission.id);
  };

  const handleRefuse = () => {
    onRefuse(mission.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden mb-4"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={mission.image}
          alt={mission.titre}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute top-4 right-4">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-[#00BFFF]">
            {mission.type}
          </span>
        </div>
        {isAccepted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-[#40E0D0]/80 flex items-center justify-center"
          >
            <span className="text-white text-xl font-bold">Mission acceptée ✓</span>
          </motion.div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{mission.titre}</h3>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-600">
            <svg className="w-5 h-5 mr-2 text-[#00BFFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="font-medium">{mission.date}</span>
            <span className="mx-2">•</span>
            <span>{mission.heure}</span>
          </div>

          <div className="flex items-center text-gray-600">
            <svg className="w-5 h-5 mr-2 text-[#FFA500]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{mission.adresse}</span>
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-1 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{mission.duree}</span>
            </div>
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-1 text-[#DEB887]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              <span>{mission.distance}</span>
            </div>
          </div>
        </div>

        {!isAccepted && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-3"
          >
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAccept}
                className="flex-1 bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white py-3 rounded-xl font-semibold shadow-lg"
              >
                Accepter
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleRefuse}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold"
              >
                Refuser
              </motion.button>
            </div>
          </motion.div>
        )}

        {isAccepted && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-full bg-[#DEB887] text-white py-3 rounded-xl font-semibold mb-3"
            >
              {isExpanded ? 'Masquer' : 'Voir'} la fiche technique
            </motion.button>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-gray-50 p-4 rounded-xl"
              >
                <h4 className="font-bold text-gray-800 mb-2">Fiche technique</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Tenue de service requise : uniforme complet</li>
                  <li>• Matériel à prévoir : gants, tablier</li>
                  <li>• Point de rendez-vous : entrée principale à 18h00</li>
                  <li>• Contact responsable : Marie Dupont - 06 12 34 56 78</li>
                  <li>• Documentation complète disponible en PDF</li>
                </ul>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-3 w-full bg-[#00BFFF] text-white py-2 rounded-lg text-sm font-semibold"
                >
                  Télécharger le PDF
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default MissionCard;
