import { useState } from 'react';
import { Trash2, Minus, Plus, ChevronDown, Banknote, Wallet, ArrowLeft, ShoppingBag, CheckCircle, UserCircle, LogIn, UserPlus } from 'lucide-react';
import { View } from '../App';
import { useCart } from '../contexts/CartContext';
import { useOrder } from '../contexts/OrderContext';
import { useAuth } from '../contexts/AuthContext';

export default function CartPage({ setView }: { setView: (v: View) => void }) {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { addOrder } = useOrder();
  const { user, login, register } = useAuth();
  
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  const handleCheckout = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (cartItems.length === 0 || !user) return;
    
    const formData = new FormData(e.currentTarget);
    const customerInfo = {
      name: user.name,
      email: user.email,
      phone: formData.get('phone') as string,
      address: `${formData.get('address1')}, ${formData.get('address2')}, ${formData.get('city')}`
    };

    addOrder({
      total: cartTotal,
      status: 'Chờ xử lý',
      items: [...cartItems],
      customerInfo
    });

    // Simulate API call for checkout
    setTimeout(() => {
      clearCart();
      setOrderSuccess(true);
    }, 800);
  };
  
  const [authError, setAuthError] = useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError(null);
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    
    if (authMode === 'login') {
      const errorMsg = await login(email.trim(), password);
      if (errorMsg) {
        setAuthError(errorMsg);
      }
    } else {
      const name = formData.get('name') as string;
      const errorMsg = await register(name.trim(), email.trim(), password);
      if (errorMsg) {
        setAuthError(errorMsg);
      }
    }
  };

  if (orderSuccess) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20 mt-4 bg-surface-container-lowest rounded-2xl ambient-shadow">
        <CheckCircle size={80} className="text-[#00C853] mb-6" />
        <h1 className="font-headline text-3xl font-bold text-primary mb-2">Đặt hàng thành công!</h1>
        <p className="font-body text-on-surface-variant max-w-md text-center mb-8">
          Cảm ơn bạn đã mua sắm tại Cellphones Store. Đơn hàng của bạn đang được xử lý và sẽ sớm được giao đến bạn.
        </p>
        <div className="flex gap-4">
          <button 
            onClick={() => {
              setOrderSuccess(false);
              setView('catalog');
            }}
            className="bg-surface-container-high text-on-surface hover:bg-surface-container-highest font-headline font-semibold py-3 px-8 rounded-xl transition-all"
          >
            Tiếp tục mua
          </button>
          <button 
            onClick={() => {
              setOrderSuccess(false);
              setView('profile');
            }}
            className="hero-gradient text-on-primary font-headline font-semibold py-3 px-8 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            Xem lịch sử đơn hàng
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mt-4">
      {/* Left Side: Cart */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        <button 
          onClick={() => setView('catalog')}
          className="text-primary hover:text-on-primary-container font-label text-sm flex items-center gap-2 mb-2 transition-colors w-fit"
        >
          <ArrowLeft size={16} /> Tiếp tục mua sắm
        </button>
        <header>
          <h1 className="font-headline text-3xl font-bold text-primary tracking-tight" style={{ letterSpacing: '-0.02em' }}>Giỏ Hàng Của Bạn</h1>
          <p className="font-body text-sm text-on-surface-variant mt-2">Vui lòng kiểm tra lại các sản phẩm đã chọn trước khi thanh toán.</p>
        </header>

        <div className="flex flex-col gap-4 mt-4">
          {cartItems.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-xl flex flex-col items-center justify-center p-12 ambient-shadow text-center">
              <div className="w-20 h-20 bg-surface-container-low rounded-full flex items-center justify-center mb-4 text-on-surface-variant">
                <ShoppingBag size={40} />
              </div>
              <h3 className="font-headline font-semibold text-lg text-on-surface mb-2">Giỏ hàng trống</h3>
              <p className="font-body text-sm text-on-surface-variant mb-6">Bạn chưa có sản phẩm nào trong giỏ hàng.</p>
              <button 
                onClick={() => setView('catalog')}
                className="bg-primary hover:bg-primary/90 text-on-primary font-headline font-semibold py-2.5 px-6 rounded-lg transition-colors"
              >
                Tiếp tục mua sắm
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.cartItemId} className="bg-surface-container-lowest rounded-xl flex items-center p-4 gap-6 ambient-shadow hover:shadow-md transition-shadow">
                <div className="w-24 h-24 bg-gradient-to-br from-[#ffffff] via-[#f8f9fa] to-[#e9ecef] rounded-lg overflow-hidden flex-shrink-0 relative flex items-center justify-center p-2 border border-outline-variant/30">
                  <div className="absolute top-0 right-0 w-12 h-12 rounded-full bg-white/60 blur-md z-0"></div>
                  <img alt={item.product.name} className="w-full h-full object-contain mix-blend-darken relative z-10 drop-shadow-md hover:scale-110 transition-transform duration-500" src={item.product.image} />
                </div>
                <div className="flex-grow flex flex-col justify-between h-full py-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-headline font-semibold text-lg text-on-surface leading-tight">{item.product.name}</h3>
                      <p className="font-body text-xs text-on-surface-variant mt-1">
                        {item.color?.name || item.color || item.product.variant} 
                        {item.variant?.label ? ` • ${item.variant.label}` : ''}
                      </p>
                    </div>
                    <button 
                      className="text-outline hover:text-error transition-colors"
                      onClick={() => removeFromCart(item.cartItemId)}
                      title="Xóa khỏi giỏ hàng"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                  <div className="flex justify-between items-end mt-4">
                    <div className="flex items-center gap-3 bg-surface-container-low rounded-full px-3 py-1">
                      <button 
                        className="text-on-surface-variant hover:text-primary disabled:opacity-50"
                        onClick={() => updateQuantity(item.cartItemId, -1)}
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="font-body text-sm font-medium w-4 text-center">{item.quantity}</span>
                      <button 
                        className="text-on-surface-variant hover:text-primary"
                        onClick={() => updateQuantity(item.cartItemId, 1)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="font-headline font-bold text-primary">
                      {item.variant?.price || item.product.price}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="bg-surface-container-lowest p-6 rounded-xl mt-4 ambient-shadow">
            <div className="flex justify-between items-center font-body text-sm text-on-surface mb-2">
              <span>Tạm tính</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
            <div className="flex justify-between items-center font-body text-sm text-on-surface mb-2">
              <span>Phí vận chuyển</span>
              <span className="text-on-surface-variant">Tính khi thanh toán</span>
            </div>
            <div className="h-px bg-outline-variant opacity-20 my-4"></div>
            <div className="flex justify-between items-center font-headline font-bold text-xl text-primary">
              <span>Tổng cộng</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
          </div>
        )}
      </div>

      {/* Right Side: Checkout Form */}
      <div className="lg:col-span-5">
        <div className="bg-surface-container-lowest rounded-xl p-8 lg:sticky top-24 ambient-shadow">
          <header className="mb-8">
            <h2 className="font-headline text-2xl font-bold text-primary tracking-tight">Thanh Toán</h2>
            <p className="font-body text-sm text-on-surface-variant mt-1">Nhập thông tin của bạn để hoàn tất đơn hàng.</p>
          </header>

          {!user ? (
            <div className="flex flex-col gap-6">
              <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/30 text-center flex flex-col items-center">
                <UserCircle size={48} className="text-secondary mb-4" />
                <h3 className="font-headline text-lg font-bold text-on-surface mb-2">Bạn chưa đăng nhập</h3>
                <p className="font-body text-sm text-on-surface-variant mb-6">Vui lòng đăng nhập hoặc đăng ký tài khoản để tiếp tục thanh toán đơn hàng.</p>
                
                <div className="w-full max-w-sm">
                  <div className="flex bg-surface-container-highest p-1 rounded-lg mb-6">
                    <button 
                      onClick={() => setAuthMode('login')}
                      className={`flex-1 py-2 font-label text-sm font-semibold rounded-md transition-all ${authMode === 'login' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
                    >
                      Đăng nhập
                    </button>
                    <button 
                      onClick={() => setAuthMode('register')}
                      className={`flex-1 py-2 font-label text-sm font-semibold rounded-md transition-all ${authMode === 'register' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
                    >
                      Đăng ký
                    </button>
                  </div>

                  <form className="flex flex-col gap-4 text-left" onSubmit={handleAuth}>
                    {authError && (
                      <div className="bg-error-container text-on-error-container text-sm font-body px-4 py-3 rounded-lg border border-error/20">
                        {authError}
                      </div>
                    )}
                    {authMode === 'register' && (
                      <input name="name" required className="w-full bg-surface-container-highest border-0 rounded-lg px-4 py-3 font-body text-sm text-on-surface focus:ring-0 focus:bg-surface-container-lowest focus:ghost-border transition-all" placeholder="Họ và tên" type="text" />
                    )}
                    <input name="email" required className="w-full bg-surface-container-highest border-0 rounded-lg px-4 py-3 font-body text-sm text-on-surface focus:ring-0 focus:bg-surface-container-lowest focus:ghost-border transition-all" placeholder="Địa chỉ Email" type="email" />
                    <input name="password" required className="w-full bg-surface-container-highest border-0 rounded-lg px-4 py-3 font-body text-sm text-on-surface focus:ring-0 focus:bg-surface-container-lowest focus:ghost-border transition-all" placeholder="Mật khẩu" type="password" />
                    
                    <button type="submit" className="w-full hero-gradient text-on-primary font-headline text-base font-bold py-3 mt-2 rounded-xl shadow-[0_4px_14px_0_rgba(0,77,100,0.39)] hover:shadow-[0_6px_20px_rgba(0,77,100,0.23)] hover:-translate-y-0.5 transition-all duration-200">
                      {authMode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          ) : (
            <form className="flex flex-col gap-6" onSubmit={handleCheckout}>
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-headline text-sm font-semibold text-primary uppercase tracking-widest">Tài khoản</h3>
                  {user && (
                    <span className="text-xs font-semibold px-2 py-1 bg-secondary-container text-on-secondary-container rounded-lg flex items-center gap-1">
                      <CheckCircle size={12} /> Đã đăng nhập
                    </span>
                  )}
                </div>
                <div className="bg-surface-container-high rounded-lg px-4 py-3 font-body text-sm text-on-surface flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <UserCircle size={20} className="text-primary" />
                    <span className="font-medium">{user.name}</span>
                    <span className="text-on-surface-variant">({user.email})</span>
                  </div>
                </div>
                <input name="phone" required defaultValue={user.phone || ''} className="w-full bg-surface-container-highest flex-1 border-0 rounded-lg px-4 py-3 font-body text-sm text-on-surface focus:ring-0 focus:bg-surface-container-lowest focus:ghost-border transition-all" placeholder="Số điện thoại" type="tel" />
              </div>

              <div className="space-y-4 mt-2">
                <h3 className="font-headline text-sm font-semibold text-primary uppercase tracking-widest mb-2">Địa chỉ giao hàng</h3>
                <div className="grid grid-cols-2 gap-4">
                  <input name="address1" required className="w-full bg-surface-container-highest border-0 rounded-lg px-4 py-3 font-body text-sm text-on-surface focus:ring-0 focus:bg-surface-container-lowest focus:ghost-border transition-all" placeholder="Số nhà/Căn hộ" type="text" />
                  <input name="address2" required className="w-full bg-surface-container-highest border-0 rounded-lg px-4 py-3 font-body text-sm text-on-surface focus:ring-0 focus:bg-surface-container-lowest focus:ghost-border transition-all" placeholder="Tên đường" type="text" />
                </div>
                <div className="relative">
                  <select name="city" required className="w-full bg-surface-container-highest border-0 rounded-lg px-4 py-3 font-body text-sm text-on-surface focus:ring-0 focus:bg-surface-container-lowest focus:ghost-border transition-all appearance-none" defaultValue={user.address === 'Hồ Chí Minh' ? 'Hồ Chí Minh' : ''}>
                    <option disabled value="">Chọn Tỉnh/Thành phố</option>
                    <option value="Hồ Chí Minh">Hồ Chí Minh</option>
                    <option value="Hà Nội">Hà Nội</option>
                    <option value="Đà Nẵng">Đà Nẵng</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-3.5 text-on-surface-variant pointer-events-none" size={20} />
                </div>
              </div>

              <div className="space-y-4 mt-2">
                <div className="flex gap-2">
                  <input className="flex-grow bg-surface-container-highest border-0 rounded-lg px-4 py-3 font-body text-sm text-on-surface focus:ring-0 focus:bg-surface-container-lowest focus:ghost-border transition-all" placeholder="Mã giảm giá" type="text" />
                  <button className="bg-surface-container-high hover:bg-outline-variant text-primary font-headline text-sm font-semibold px-6 rounded-lg transition-colors" type="button">Áp dụng</button>
                </div>
              </div>

              <div className="space-y-4 mt-2">
                <h3 className="font-headline text-sm font-semibold text-primary uppercase tracking-widest mb-2">Phương thức thanh toán</h3>
                <div className="grid grid-cols-2 gap-4">
                  <label className="cursor-pointer">
                    <input type="radio" name="payment" value="cash" className="peer sr-only" defaultChecked />
                    <div className="bg-surface-container-highest peer-checked:bg-primary-container peer-checked:text-on-primary-container text-on-surface-variant rounded-lg p-4 flex flex-col items-center justify-center gap-2 transition-all border-2 border-transparent peer-checked:border-primary">
                      <Banknote size={24} />
                      <span className="font-body text-sm font-medium text-center">Thanh toán khi nhận</span>
                    </div>
                  </label>
                  <label className="cursor-pointer">
                    <input type="radio" name="payment" value="digital" className="peer sr-only" />
                    <div className="bg-surface-container-highest peer-checked:bg-primary-container peer-checked:text-on-primary-container text-on-surface-variant rounded-lg p-4 flex flex-col items-center justify-center gap-2 transition-all border-2 border-transparent peer-checked:border-primary">
                      <Wallet size={24} />
                      <span className="font-body text-sm font-medium">VNPay / Momo</span>
                    </div>
                  </label>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={cartItems.length === 0}
                className="w-full mt-6 hero-gradient text-on-primary font-headline text-lg font-bold py-4 rounded-xl shadow-[0_4px_14px_0_rgba(0,77,100,0.39)] hover:shadow-[0_6px_20px_rgba(0,77,100,0.23)] hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none"
              >
                Đặt hàng
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
