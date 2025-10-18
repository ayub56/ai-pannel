import React, { useState } from 'react';
import RegistrationForm from './components/RegistrationForm';
import DigitalIdCard from './components/DigitalIdCard';
import Chatbot from './components/Chatbot';
import Portfolio from './components/Portfolio';
import { ChatIcon } from './components/icons/ChatIcon';
import { CloseIcon } from './components/icons/CloseIcon';
import type { UserData } from './types';

type View = 'form' | 'id_card' | 'portfolio';

const App: React.FC = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [view, setView] = useState<View>('form');
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleRegistrationSuccess = (data: UserData) => {
    setUserData(data);
    setView('id_card');
  };
  
  const handleGoBack = () => {
    setUserData(null);
    setView('form');
  }
  
  const handleNavClick = (newView: 'form' | 'portfolio') => {
    setView(newView);
  }

  const NavLink: React.FC<{
    onClick: () => void;
    isActive: boolean;
    children: React.ReactNode;
  }> = ({ onClick, isActive, children }) => (
    <button
      onClick={onClick}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive
          ? 'bg-primary text-white'
          : 'text-gray-600 hover:bg-gray-200 hover:text-dark'
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-light text-dark">
       <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div
              className="flex items-center cursor-pointer"
              onClick={() => handleNavClick('form')}
            >
              <h1 className="text-2xl font-bold text-primary">AI Support Portal</h1>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <NavLink onClick={() => handleNavClick('form')} isActive={view === 'form' || view === 'id_card'}>
                  Register (Generate ID)
                </NavLink>
                <NavLink onClick={() => handleNavClick('portfolio')} isActive={view === 'portfolio'}>
                  Portfolio
                </NavLink>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <div className="flex flex-col items-center p-4 sm:p-6 md:p-8">
        <main className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-10 transition-all duration-500">
          {view === 'form' && <RegistrationForm onSuccess={handleRegistrationSuccess} />}
          {view === 'id_card' && userData && <DigitalIdCard user={userData} onBack={handleGoBack} />}
          {view === 'portfolio' && <Portfolio />}
        </main>

        <footer className="w-full text-center mt-8 text-gray-500">
          <p>&copy; {new Date().getFullYear()} Saylani Welfare International Trust. All Rights Reserved.</p>
        </footer>
      </div>


      {/* Chatbot Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="bg-primary text-white p-4 rounded-full shadow-lg hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transform hover:scale-110 transition-transform duration-200"
          aria-label="Toggle Chat"
        >
          {isChatOpen ? <CloseIcon /> : <ChatIcon />}
        </button>
      </div>

      {/* Chatbot Window */}
      {isChatOpen && <Chatbot onClose={() => setIsChatOpen(false)} />}
    </div>
  );
};

export default App;