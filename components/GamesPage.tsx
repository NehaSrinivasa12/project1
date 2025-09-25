import React from 'react';
import type { View } from '../types';

interface GamesPageProps {
  setView: (view: View) => void;
  onBack: () => void;
}

const GamesPage: React.FC<GamesPageProps> = ({ setView, onBack }) => {
  const games = [
    { id: 'farming_game', name: 'Crop Farming', description: 'Plant, grow, and harvest crops for points!', color: 'from-green-400 to-blue-500' },
    { id: 'puzzle_game', name: 'Puzzle Time', description: 'Solve the jigsaw and earn points!', color: 'from-purple-400 to-pink-500' },
    { id: 'blocks_game', name: 'Building Blocks', description: 'Unleash your creativity with shapes.', color: 'from-yellow-400 to-orange-500' },
  ];

  return (
    <div className="p-8">
      <button onClick={onBack} className="mb-8 px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">&larr; Back to Home</button>
      <h1 className="text-4xl font-bold text-center mb-8">Game Zone</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {games.map(game => (
          <div 
            key={game.id} 
            onClick={() => setView(game.id as View)}
            className={`bg-gradient-to-br ${game.color} text-white p-8 rounded-2xl shadow-lg text-center cursor-pointer transform hover:scale-105 transition-transform duration-300 flex flex-col`}
          >
            <h2 className="text-3xl font-bold mb-2">{game.name}</h2>
            <p className="flex-grow">{game.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GamesPage;
