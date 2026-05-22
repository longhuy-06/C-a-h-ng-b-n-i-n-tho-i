import { useState, useEffect } from 'react';
import CatalogPage from './pages/CatalogPage';
import ProfilePage from './pages/ProfilePage';
import CartPage from './pages/CartPage';
import AdminPage from './pages/AdminPage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useRole } from './contexts/RoleContext';
import { UserCog } from 'lucide-react';

export type View = 'catalog' | 'profile' | 'cart' | 'admin';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('catalog');
  const { role, toggleRole, isAdmin } = useRole();

  useEffect(() => {
    if (!isAdmin && currentView === 'admin') {
      setCurrentView('catalog');
    }
  }, [isAdmin, currentView]);

  if (currentView === 'admin' && isAdmin) {
    return (
      <>
        <AdminPage setView={setCurrentView} />
        <div className="fixed bottom-6 right-6 z-50 group">
          <button 
            onClick={toggleRole} 
            className={`flex items-center gap-2 rounded-full px-5 py-3 shadow-xl transition-all duration-300 font-semibold transform hover:scale-105 active:scale-95 ${isAdmin ? 'bg-[#d70018] text-white hover:bg-[#d70018]/90 hover:shadow-[#d70018]/20 hover:shadow-2xl' : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest border border-outline/10 hover:shadow-lg'}`}
          >
            <UserCog size={20} className="group-hover:rotate-12 transition-transform" />
            Chế độ: {isAdmin ? 'Quản trị viên' : 'Khách hàng'}
          </button>
        </div>
      </>
    );
  }

  return (
    <div className="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary min-h-screen flex flex-col relative">
      <Navbar currentView={currentView} setView={setCurrentView} />
      <div className="flex-grow pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto w-full">
        {currentView === 'catalog' && <CatalogPage setView={setCurrentView} />}
        {currentView === 'profile' && <ProfilePage setView={setCurrentView} />}
        {currentView === 'cart' && <CartPage setView={setCurrentView} />}
      </div>
      <Footer />
      
      {/* Floating Role Switcher */}
      <div className="fixed bottom-6 right-6 z-50 group">
        <button 
          onClick={toggleRole} 
          className={`flex items-center gap-2 rounded-full px-5 py-3 shadow-xl transition-all duration-300 font-semibold transform hover:scale-105 active:scale-95 ${isAdmin ? 'bg-[#d70018] text-white hover:bg-[#d70018]/90 hover:shadow-[#d70018]/20 hover:shadow-2xl' : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest border border-outline/10 hover:shadow-lg'}`}
        >
          <UserCog size={20} className="group-hover:rotate-12 transition-transform" />
          Chế độ: {isAdmin ? 'Quản trị viên' : 'Khách hàng'}
        </button>
      </div>
    </div>
  );
}
