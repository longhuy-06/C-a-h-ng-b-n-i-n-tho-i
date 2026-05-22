import { ShoppingCart, UserCircle, ShieldAlert, LogIn } from 'lucide-react';
import { View } from '../App';
import { useRole } from '../contexts/RoleContext';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useStore } from '../contexts/StoreContext';

export default function Navbar({ currentView, setView }: { currentView: View, setView: (v: View) => void }) {
  const { isAdmin } = useRole();
  const { cartItems } = useCart();
  const { user } = useAuth();
  const { storeInfo } = useStore();
  
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="glass-header fixed top-0 w-full z-50 transition-all duration-300 shadow-md">
      <div className="flex justify-between items-center px-4 md:px-8 h-16 w-full max-w-7xl mx-auto">
        <div className="text-xl md:text-2xl font-headline font-extrabold tracking-tight text-white cursor-pointer hover:opacity-90 transition-opacity uppercase truncate max-w-[200px] md:max-w-xs" onClick={() => setView('catalog')} title={storeInfo.name}>
          {storeInfo.name}
        </div>
        <nav className="hidden md:flex gap-8">
          <button 
            onClick={() => setView('catalog')}
            className={`${currentView === 'catalog' ? 'text-white border-b-2 border-white pb-1' : 'text-white/80 hover:text-white'} font-headline tracking-tight font-semibold transition-all scale-95 active:opacity-80`}
          >
            Cửa hàng
          </button>
          <button 
            onClick={() => setView('cart')}
            className={`${currentView === 'cart' ? 'text-white border-b-2 border-white pb-1' : 'text-white/80 hover:text-white'} font-headline tracking-tight font-semibold transition-all scale-95 active:opacity-80 flex items-center gap-1`}
          >
            Giỏ hàng {totalItems > 0 && <span className="text-[10px] bg-[#d70018] text-white px-1.5 py-0.5 rounded-full">{totalItems}</span>}
          </button>
          <button 
            onClick={() => setView('profile')}
            className={`${currentView === 'profile' ? 'text-white border-b-2 border-white pb-1' : 'text-white/80 hover:text-white'} font-headline tracking-tight font-semibold transition-all scale-95 active:opacity-80`}
          >
            Tài khoản
          </button>
        </nav>
        <div className="flex items-center gap-4">
          {isAdmin && (
             <button 
              onClick={() => setView('admin')}
              className="text-[#ffca2c] hover:opacity-80 transition-colors scale-95 active:opacity-80 mr-2"
              title="Trang quản trị"
            >
              <ShieldAlert size={20} />
            </button>
          )}
          <button onClick={() => setView('cart')} className="relative text-white hover:opacity-80 transition-colors scale-95 active:opacity-80">
            <ShoppingCart />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#d70018] text-white text-[10px] font-bold px-1.5 min-w-[16px] h-4 flex items-center justify-center rounded-full border border-white/20">
                {totalItems}
              </span>
            )}
          </button>
          {user ? (
            <button onClick={() => setView('profile')} className="text-white hover:opacity-80 transition-colors scale-95 active:opacity-80 flex items-center gap-2 ml-2">
              <UserCircle />
              <span className="hidden sm:inline font-headline text-sm font-semibold max-w-[100px] truncate">{user.name}</span>
            </button>
          ) : (
            <button onClick={() => setView('profile')} className="text-white hover:opacity-80 transition-colors scale-95 active:opacity-80 flex items-center gap-2 ml-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/20">
              <LogIn size={16} />
              <span className="hidden sm:inline font-headline text-sm font-semibold">Đăng nhập</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
