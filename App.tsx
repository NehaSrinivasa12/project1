import React, { useState, useCallback, useMemo } from 'react';
import type { User, View, Subject, Certificate } from './types';
import { SUBJECT_DATA, AVATARS, POINTS_FOR_AVATAR } from './constants';

import LoginPage from './components/LoginPage';
import HomePage from './components/HomePage';
import SubjectsPage from './components/SubjectsPage';
import QuizPage from './components/QuizPage';
import CertificatePage from './components/CertificatePage';
import GamesPage from './components/GamesPage';
import ProfilePage from './components/ProfilePage';
import FarmingGame from './components/FarmingGame';
import PuzzleGame from './components/PuzzleGame';
import BuildingBlocksGame from './components/BuildingBlocksGame';


export const UserContext = React.createContext<{
  user: User | null;
  updateUser: (updatedUser: Partial<User>) => void;
}>({ user: null, updateUser: () => {} });

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<View>('login');
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [lastCertificate, setLastCertificate] = useState<Certificate | null>(null);

  const updateUser = useCallback((updatedUser: Partial<User>) => {
    setUser((prevUser) => {
      if (!prevUser) return null;
      
      const newUser = { ...prevUser, ...updatedUser };
      
      const newAvatarsUnlocked = Math.floor(newUser.points / POINTS_FOR_AVATAR);
      const currentAvatarsUnlocked = Math.floor(prevUser.points / POINTS_FOR_AVATAR);

      if (newAvatarsUnlocked > currentAvatarsUnlocked) {
        const newlyUnlocked = AVATARS.slice(0, newAvatarsUnlocked + 1).map(a => a.id);
        newUser.unlockedAvatarIds = Array.from(new Set([...prevUser.unlockedAvatarIds, ...newlyUnlocked]));
      }

      return newUser;
    });
  }, []);

  const userContextValue = useMemo(() => ({ user, updateUser }), [user, updateUser]);

  const handleLogin = (name: string, email: string) => {
    setUser({
      name,
      email,
      points: 0,
      avatarId: 1,
      unlockedAvatarIds: [1],
      certificates: [],
    });
    setCurrentView('home');
  };

  const handleSelectGrade = (grade: number) => {
    setSelectedGrade(grade);
    setCurrentView('subjects');
  };

  const handleSelectSubject = (subject: Subject) => {
    setSelectedSubject(subject);
    setCurrentView('quiz');
  };
  
  const handleQuizComplete = (score: number) => {
    if (user && selectedSubject && selectedGrade) {
      if(score / selectedSubject.quiz.length > 0.7) { // Pass if > 70%
        const newCertificate: Certificate = {
            id: `${Date.now()}`,
            topic: selectedSubject.name,
            grade: selectedGrade,
            date: new Date().toLocaleDateString(),
        };
        updateUser({
            points: user.points + 100,
            certificates: [...user.certificates, newCertificate],
        });
        setLastCertificate(newCertificate);
        setCurrentView('certificate');
      } else {
        alert("You didn't pass. Please try again after reviewing the material.");
        setCurrentView('subjects');
      }
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'login':
        return <LoginPage onLogin={handleLogin} />;
      case 'home':
        return <HomePage onSelectGrade={handleSelectGrade} setView={setCurrentView} />;
      case 'subjects':
        return <SubjectsPage grade={selectedGrade!} onSelectSubject={handleSelectSubject} onBack={() => setCurrentView('home')} />;
      case 'quiz':
        return <QuizPage subject={selectedSubject!} onComplete={handleQuizComplete} onBack={() => setCurrentView('subjects')} />;
      case 'certificate':
        return <CertificatePage certificate={lastCertificate!} onBack={() => setCurrentView('home')} />;
      case 'games':
        return <GamesPage setView={setCurrentView} onBack={() => setCurrentView('home')} />;
      case 'profile':
        return <ProfilePage onBack={() => setCurrentView('home')} />;
      case 'farming_game':
        return <FarmingGame onBack={() => setCurrentView('games')} />;
      case 'puzzle_game':
        return <PuzzleGame onBack={() => setCurrentView('games')} />;
      case 'blocks_game':
        return <BuildingBlocksGame onBack={() => setCurrentView('games')} />;
      default:
        return <HomePage onSelectGrade={handleSelectGrade} setView={setCurrentView} />;
    }
  };

  return (
    <UserContext.Provider value={userContextValue}>
      <div className="bg-blue-50 min-h-screen text-gray-800 font-sans">
        {renderContent()}
      </div>
    </UserContext.Provider>
  );
};

export default App;
