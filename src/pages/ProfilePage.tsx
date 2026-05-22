import { useState } from 'react';
import { User, Receipt, Star, LogOut, Edit2, Tag, MessageSquare, ArrowLeft, PackageOpen, ChevronRight, X, UserCircle } from 'lucide-react';
import { View } from '../App';
import { useOrder, Order } from '../contexts/OrderContext';
import { useAuth } from '../contexts/AuthContext';

export default function ProfilePage({ setView }: { setView: (v: View) => void }) {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'reviews'>('orders');
  const { orders } = useOrder();
  const { user, logout, login, register, updateProfile } = useAuth();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  const getStatusColor = (status: Order['status']) => {
    switch(status) {
      case 'Hoàn thành': return 'bg-secondary-container text-on-secondary-container';
      case 'Đang giao': return 'bg-tertiary-fixed-dim/30 text-tertiary';
      case 'Chờ xử lý': return 'bg-surface-container-highest text-on-surface-variant';
      case 'Đã hủy': return 'bg-error-container text-on-error-container';
      default: return 'bg-surface-container text-on-surface';
    }
  };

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

  const handleLogout = () => {
    logout();
    setView('catalog');
  };

  if (!user) {
    return (
      <div className="w-full max-w-md mx-auto mt-12 bg-surface-container-lowest rounded-2xl ambient-shadow p-8 flex flex-col items-center">
        <UserCircle size={64} className="text-secondary mb-6" />
        <h1 className="font-headline text-2xl font-bold text-on-surface mb-2">Đăng nhập tài khoản</h1>
        <p className="font-body text-sm text-on-surface-variant mb-8 text-center">Vui lòng đăng nhập để xem thông tin cá nhân và lịch sử đơn hàng của bạn.</p>
        
        <div className="w-full">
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
    );
  }

  const userOrders = orders.filter(o => o.customerInfo.email.toLowerCase() === user.email.toLowerCase());
  const completedOrders = userOrders.filter(o => o.status === 'Hoàn thành' || o.status === 'Đang giao' || o.status === 'Chờ xử lý'); // points for all valid orders
  const totalAmount = completedOrders.reduce((sum, order) => sum + order.total, 0);
  const rewardPoints = Math.floor(totalAmount / 100000); // 1 point for every 100,000 VND

  const handleSaveProfile = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    updateProfile({
      name: formData.get('name') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
    });
    setIsEditingProfile(false);
  };

  return (
    <div className="flex flex-col md:flex-row gap-12 w-full mt-4">
      <aside className="hidden md:flex flex-col w-64 shrink-0 bg-surface-container-lowest ambient-shadow rounded-xl p-4 gap-2">
        <button 
          onClick={() => setView('catalog')}
          className="text-primary hover:text-on-primary-container font-label text-sm flex items-center gap-2 mb-4 px-4 transition-colors w-fit"
        >
          <ArrowLeft size={16} /> Quay lại cửa hàng
        </button>
        <div className="font-headline text-lg font-bold text-on-surface mb-6 px-4">Tài Khoản Của Tôi</div>
        <button onClick={() => setActiveTab('profile')} className={`flex items-center gap-3 px-4 py-3 font-label font-medium rounded-lg text-left transition-colors ${activeTab === 'profile' ? 'text-primary border-l-4 border-primary bg-surface-container-highest rounded-l-none' : 'text-on-surface-variant hover:bg-surface-container'}`}>
          <User size={20} fill={activeTab === 'profile' ? "currentColor" : "none"} /> Thông tin cá nhân
        </button>
        <button onClick={() => setActiveTab('orders')} className={`flex items-center gap-3 px-4 py-3 font-label font-medium rounded-lg text-left transition-colors ${activeTab === 'orders' ? 'text-primary border-l-4 border-primary bg-surface-container-highest rounded-l-none' : 'text-on-surface-variant hover:bg-surface-container'}`}>
          <Receipt size={20} fill={activeTab === 'orders' ? "currentColor" : "none"} /> Lịch sử đơn hàng
        </button>
        <button onClick={() => setActiveTab('reviews')} className={`flex items-center gap-3 px-4 py-3 font-label font-medium rounded-lg text-left transition-colors ${activeTab === 'reviews' ? 'text-primary border-l-4 border-primary bg-surface-container-highest rounded-l-none' : 'text-on-surface-variant hover:bg-surface-container'}`}>
          <Star size={20} fill={activeTab === 'reviews' ? "currentColor" : "none"} /> Đánh giá của tôi
        </button>
        <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container transition-colors font-label font-medium rounded-lg mt-auto text-left">
          <LogOut size={20} /> Đăng xuất
        </button>
      </aside>

      <div className="flex-1 flex flex-col gap-12">
        {activeTab === 'profile' && (
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="md:col-span-2 bg-surface-container-lowest rounded-xl p-8 flex items-center gap-8 relative overflow-hidden ambient-shadow">
              <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 ring-4 ring-surface-container-low">
                <img alt="User Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3Oq-ezwhgPF1jy7lxu-zVGSbX8pT5MwRmlVP70hmzb8U98ffHvhzBfB7vE4HiOWDtFB_oLAMxf9iP_6l5hev-5BUNloZY-O-OTRwNVXnn7wzGObI2iwtXiNK4bXtCTJAgMVXiMwVryhEJLWXJo2FE4K1Wazpk-5b_AERzF1dshR3onphcSgW8zsEHOmWK0M9VxKsm7VnBlvwvCWwCdi-RXL1wRTnp6TH1thjuPUpKkdlYEKyUgKxS1snOTfmUsmDPnQGvak3upaA" />
              </div>
              <div className="z-10 relative flex-1">
                {!isEditingProfile ? (
                  <>
                    <h1 className="font-headline text-3xl font-bold tracking-tight text-on-surface mb-1">{user.name}</h1>
                    <p className="font-body text-on-surface-variant mb-4">{user.email}</p>
                    <p className="font-body text-on-surface-variant mb-1 text-sm"><span className="font-medium mr-1">📞 Số điện thoại:</span> {user.phone || 'Chưa cập nhật'}</p>
                    <p className="font-body text-on-surface-variant mb-4 text-sm"><span className="font-medium mr-1">📍 Địa chỉ:</span> {user.address || 'Chưa cập nhật'}</p>
                    <button 
                      onClick={() => setIsEditingProfile(true)}
                      className="bg-primary hover:bg-primary-container text-on-primary font-label px-5 py-2 rounded-full transition-colors flex items-center gap-2">
                      <Edit2 size={16} /> Chỉnh sửa hồ sơ
                    </button>
                  </>
                ) : (
                  <form onSubmit={handleSaveProfile} className="flex flex-col gap-3 max-w-sm">
                    <input name="name" defaultValue={user.name} required className="w-full bg-surface-container-low border border-outline-variant/50 rounded-lg px-4 py-2 font-body text-sm text-on-surface focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none" placeholder="Họ và tên" type="text" />
                    <input name="phone" defaultValue={user.phone} className="w-full bg-surface-container-low border border-outline-variant/50 rounded-lg px-4 py-2 font-body text-sm text-on-surface focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none" placeholder="Số điện thoại" type="tel" />
                    <input name="address" defaultValue={user.address} className="w-full bg-surface-container-low border border-outline-variant/50 rounded-lg px-4 py-2 font-body text-sm text-on-surface focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none" placeholder="Địa chỉ giao hàng" type="text" />
                    <div className="flex gap-2 mt-2">
                      <button type="submit" className="bg-primary text-on-primary font-label px-4 py-2 rounded-lg text-sm transition-colors hover:shadow-md">Lưu thay đổi</button>
                      <button type="button" onClick={() => setIsEditingProfile(false)} className="bg-surface-container-high text-on-surface font-label px-4 py-2 rounded-lg text-sm transition-colors hover:bg-surface-container-highest">Hủy</button>
                    </div>
                  </form>
                )}
              </div>
              <div className="absolute -right-12 -top-12 w-64 h-64 bg-gradient-to-br from-primary-container/10 to-primary/5 rounded-full blur-3xl pointer-events-none"></div>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-8 flex flex-col justify-center items-center text-center relative overflow-hidden group hover:bg-surface-container transition-colors ambient-shadow">
              <Tag className="text-tertiary mb-3 w-10 h-10" fill="currentColor" />
              <div className="font-body text-sm text-on-surface-variant mb-1">Điểm tích luỹ</div>
              <div className="font-headline text-4xl font-extrabold text-primary">{rewardPoints.toLocaleString('vi-VN')}</div>
              <div className="absolute inset-0 bg-gradient-to-br from-tertiary-fixed-dim/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            </div>
          </section>
        )}

        {activeTab === 'orders' && (
          <section className="bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col ambient-shadow animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="px-6 py-5 bg-surface-container-lowest flex justify-between items-center border-b border-outline/30">
              <h2 className="font-headline text-lg font-bold text-on-surface">Lịch sử đơn hàng</h2>
            </div>
            {userOrders.length === 0 ? (
              <div className="p-12 text-center flex flex-col items-center">
                <PackageOpen size={48} className="text-surface-variant mb-4" />
                <p className="font-headline text-lg font-semibold text-on-surface mb-2">Bạn chưa có đơn hàng nào.</p>
                <button onClick={() => setView('catalog')} className="text-primary hover:underline font-label font-medium">Bắt đầu mua sắm ngay</button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left font-body text-sm">
                  <thead className="bg-surface-container-high text-on-surface-variant font-medium">
                    <tr>
                      <th className="px-6 py-4 rounded-tl-xl whitespace-nowrap">Mã đơn</th>
                      <th className="px-6 py-4 whitespace-nowrap">Ngày đặt</th>
                      <th className="px-6 py-4 whitespace-nowrap">Tổng tiền</th>
                      <th className="px-6 py-4 whitespace-nowrap">Trạng thái</th>
                      <th className="px-6 py-4 rounded-tr-xl w-10 shrink-0"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container-low">
                    {userOrders.map((order) => (
                      <tr key={order.id} onClick={() => setSelectedOrder(order)} className="hover:bg-surface-container-low/50 transition-colors cursor-pointer">
                        <td className="px-6 py-4 font-mono text-on-surface whitespace-nowrap">{order.id}</td>
                        <td className="px-6 py-4 text-on-surface-variant whitespace-nowrap">{order.date}</td>
                        <td className="px-6 py-4 font-medium text-on-surface whitespace-nowrap">{formatCurrency(order.total)}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>{order.status}</span>
                        </td>
                        <td className="px-6 py-4 text-on-surface-variant">
                          <ChevronRight size={18} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {activeTab === 'reviews' && (
          <section className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="font-headline text-2xl font-bold text-on-surface tracking-tight">Đánh giá của tôi</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container-lowest p-6 rounded-xl flex flex-col gap-4 ambient-shadow">
                <div className="flex gap-4 items-start">
                  <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-surface-container">
                    <img alt="Product" className="w-full h-full object-cover mix-blend-darken" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIqSROPHoIq7u0TJzQUe-ltNaNpG-XeDFeMejMyEnB4s3X0Mao7BklBQnLsvg0KTp5IYbCnJ30gkU1jsmt_Od1_QC8edPVNodslh6nRfqB1nxnalcUNguAnDiODfnEO_rc5VJOp7UsjAF2mLCI_QMfpIp7M6jzy49SVDSa9VlbHmN_tMaRUj0DgX2-2ZQwXxuArvTQ53Fmtd1O2y7IsETU3WOZYwxO8Qu8zofWVDslmjpo1rIE_mGwuRAfi7LJ6RuTLalr2oDewvU" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-headline font-semibold text-on-surface mb-1">AeroPhone Pro Max 512GB</h3>
                    <div className="flex text-primary text-sm mb-2 gap-0.5">
                      <Star size={16} fill="currentColor" strokeWidth={0} />
                      <Star size={16} fill="currentColor" strokeWidth={0} />
                      <Star size={16} fill="currentColor" strokeWidth={0} />
                      <Star size={16} fill="currentColor" strokeWidth={0} />
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                         <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77V2z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-body text-sm text-on-surface-variant italic">"Chất lượng hoàn thiện tuyệt đỉnh và camera thì quá xuất sắc. Rất khuyên dùng cho nhu cầu nhiếp ảnh di động chuyên nghiệp."</p>
                <div className="mt-auto pt-4 flex justify-between items-center text-xs text-outline">
                  <span>Đã đánh giá vào 28 Th10, 2023</span>
                  <button className="hover:text-primary transition-colors flex items-center gap-1">
                    <Edit2 size={14} /> Sửa
                  </button>
                </div>
              </div>

              <div className="bg-surface-container-low border border-dashed border-outline-variant p-6 rounded-xl flex flex-col justify-center items-center text-center gap-3 hover:bg-surface-container transition-colors cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h3 className="font-headline font-semibold text-on-surface">Viết đánh giá</h3>
                  <p className="font-body text-sm text-on-surface-variant">Bạn có 2 sản phẩm chưa đánh giá từ các đơn hàng gần đây.</p>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedOrder(null)}></div>
          <div className="bg-surface-container-lowest rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden relative z-10 ambient-shadow flex flex-col animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-outline/20 flex justify-between items-center bg-surface-container">
              <div>
                <h3 className="font-headline text-xl font-bold text-on-surface">Chi tiết đơn hàng</h3>
                <p className="font-mono text-sm text-on-surface-variant mt-1">{selectedOrder.id}</p>
              </div>
              <button 
                onClick={() => setSelectedOrder(null)} 
                className="p-2 rounded-full bg-surface-container-high hover:bg-surface-container-highest transition-colors text-on-surface"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6">
              <div className="flex justify-between items-center p-4 bg-surface-container rounded-xl">
                <div>
                  <div className="font-label text-xs text-on-surface-variant mb-1 uppercase tracking-wider">Trạng thái</div>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(selectedOrder.status)}`}>{selectedOrder.status}</span>
                </div>
                <div className="text-right">
                  <div className="font-label text-xs text-on-surface-variant mb-1 uppercase tracking-wider">Ngày đặt hàng</div>
                  <div className="font-body font-medium text-on-surface">{selectedOrder.date}</div>
                </div>
              </div>

              <div>
                <h4 className="font-headline font-semibold text-on-surface mb-3">Sản phẩm đã mua</h4>
                <div className="border border-outline/20 rounded-xl overflow-hidden divide-y divide-outline/10">
                  {selectedOrder.items && selectedOrder.items.length > 0 ? (
                    selectedOrder.items.map((item) => (
                      <div key={item.cartItemId} className="flex gap-4 p-4 bg-surface-container-lowest">
                        <div className="w-16 h-16 rounded-lg bg-surface-container overflow-hidden shrink-0 flex items-center justify-center p-1">
                          <img src={item.product.image} className="w-full h-full object-contain mix-blend-darken" alt="" />
                        </div>
                        <div className="flex-1 flex flex-col justify-center">
                          <div className="font-headline font-semibold text-on-surface leading-tight mb-1">{item.product.name}</div>
                          <div className="font-body text-xs text-on-surface-variant">
                            Phân loại: {item.color?.name || item.color || item.product.variant}{item.variant?.label ? ` • ${item.variant.label}` : ''}
                          </div>
                        </div>
                        <div className="flex flex-col items-end justify-center">
                          <div className="font-headline font-bold text-primary mb-1">{formatCurrency(item.variant?.price || item.product.price)}</div>
                          <div className="font-body text-xs text-on-surface-variant">Số lượng: {item.quantity}</div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 text-center text-sm text-on-surface-variant font-body">Không có chi tiết sản phẩm.</div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-surface-container rounded-xl p-4">
                  <h4 className="font-headline text-sm font-semibold text-on-surface mb-3 uppercase tracking-wider">Thông tin nhận hàng</h4>
                  <div className="font-body text-sm text-on-surface-variant space-y-1">
                    <div><strong className="text-on-surface font-medium">Người nhận:</strong> {selectedOrder.customerInfo.name}</div>
                    <div><strong className="text-on-surface font-medium">Điện thoại:</strong> {selectedOrder.customerInfo.phone}</div>
                    <div><strong className="text-on-surface font-medium">Địa chỉ:</strong> {selectedOrder.customerInfo.address}</div>
                  </div>
                </div>
                <div className="bg-surface-container rounded-xl p-4 flex flex-col justify-between">
                  <div>
                    <h4 className="font-headline text-sm font-semibold text-on-surface mb-3 uppercase tracking-wider">Thanh toán</h4>
                    <div className="font-body text-sm text-on-surface-variant">Thanh toán khi nhận hàng (COD)</div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-outline/20 flex justify-between items-center text-sm">
                    <span className="font-medium text-on-surface">Tổng cộng</span>
                    <span className="font-headline font-bold text-primary text-lg">{formatCurrency(selectedOrder.total)}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-surface-container border-t border-outline/20 text-center">
               <button onClick={() => setSelectedOrder(null)} className="font-label font-bold text-primary bg-primary/10 hover:bg-primary/20 px-8 py-2.5 rounded-lg transition-colors">Đóng</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
