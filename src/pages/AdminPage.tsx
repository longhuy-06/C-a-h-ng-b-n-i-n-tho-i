import { useState, useEffect } from 'react';
import { LayoutDashboard, Package, Receipt, Settings, Bell, TrendingUp, ShoppingBag, AlertTriangle, Search, Filter, X, Check, Banknote, Clock, Truck, FileCheck, BarChart, Plus, Edit} from 'lucide-react';
import { View } from '../App';
import { useOrder, Order } from '../contexts/OrderContext';
import { useStore } from '../contexts/StoreContext';
import { useProduct, Product } from '../contexts/ProductContext';

export default function AdminPage({ setView }: { setView: (v: View) => void }) {
  const { orders, updateOrderStatus } = useOrder();
  const { storeInfo, updateStoreInfo } = useStore();
  const { products, addProduct, updateProduct } = useProduct();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'reports' | 'settings' | 'inventory'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReportDay, setSelectedReportDay] = useState(6);
  const [showAddProduct, setShowAddProduct] = useState(false);
  
  const [showNotifications, setShowNotifications] = useState(false);
  
  // Settings Form State
  const [formStoreName, setFormStoreName] = useState(storeInfo.name);
  const [formStorePhone, setFormStorePhone] = useState(storeInfo.phone);
  const [formStoreAddress, setFormStoreAddress] = useState(storeInfo.address);
  const [formNotifications, setFormNotifications] = useState(storeInfo.notifications);
  const [saveSuccess, setSaveSuccess] = useState<'storeInfo' | 'notifications' | null>(null);

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    price: '',
    category: 'Điện thoại',
    stock: 0,
    image: '',
    variant: '',
    badge: 'Mới',
    colors: [{ name: 'Mặc định', hex: '#cccccc' }],
    capacities: []
  });

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price) return;
    addProduct({
      name: newProduct.name,
      price: newProduct.price,
      oldPrice: newProduct.oldPrice,
      category: newProduct.category || 'Khác',
      stock: newProduct.stock || 0,
      image: newProduct.image || 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=400&q=80',
      variant: newProduct.variant || 'Tiêu chuẩn',
      badge: newProduct.badge,
      colors: newProduct.colors || [],
      capacities: newProduct.capacities || []
    });
    setShowAddProduct(false);
    setNewProduct({
      name: '', price: '', category: 'Điện thoại', stock: 0, image: '', variant: '', badge: 'Mới', colors: [{ name: 'Mặc định', hex: '#cccccc' }], capacities: []
    });
  };

  const handleUpdateProduct = () => {
    if (!editingProduct || !editingProduct.name || !editingProduct.price) return;
    updateProduct(editingProduct.id, {
      name: editingProduct.name,
      price: editingProduct.price,
      oldPrice: editingProduct.oldPrice,
      category: editingProduct.category,
      stock: editingProduct.stock,
      image: editingProduct.image,
      variant: editingProduct.variant,
      badge: editingProduct.badge,
    });
    setEditingProduct(null);
  };

  useEffect(() => {
    if (activeTab === 'settings') {
      setFormStoreName(storeInfo.name);
      setFormStorePhone(storeInfo.phone);
      setFormStoreAddress(storeInfo.address);
      setFormNotifications(storeInfo.notifications);
      setSaveSuccess(null);
    }
  }, [activeTab, storeInfo]);

  const handleSaveStoreInfo = (area: 'storeInfo' | 'notifications' = 'storeInfo') => {
    updateStoreInfo({
      name: formStoreName,
      phone: formStorePhone,
      address: formStoreAddress,
      notifications: formNotifications,
    });
    setSaveSuccess(area);
    setTimeout(() => setSaveSuccess(null), 3000);
  };

  const reportData = [
    { day: 'T6', revenue: 15400000, percentage: 30 },
    { day: 'T7', revenue: 21500000, percentage: 45 },
    { day: 'CN', revenue: 11200000, percentage: 25 },
    { day: 'T2', revenue: 32500000, percentage: 60 },
    { day: 'T3', revenue: 25800000, percentage: 50 },
    { day: 'T4', revenue: 41000000, percentage: 80 },
    { day: 'Hôm nay', revenue: 52400000, percentage: 95 },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'Chờ xử lý': return <Clock size={16} />;
      case 'Đang giao': return <Truck size={16} />;
      case 'Hoàn thành': return <FileCheck size={16} />;
      case 'Đã hủy': return <X size={16} />;
      default: return null;
    }
  };

  const getStatusColorClass = (status: Order['status']) => {
    switch (status) {
      case 'Chờ xử lý': return 'bg-tertiary-fixed-dim/30 text-tertiary border border-tertiary/20';
      case 'Đang giao': return 'bg-[#0052cc]/10 text-[#0052cc] border border-[#0052cc]/20';
      case 'Hoàn thành': return 'bg-secondary-container text-on-secondary-container border border-secondary/20';
      case 'Đã hủy': return 'bg-error-container text-on-error-container border border-error/20';
      default: return 'bg-surface-container text-on-surface';
    }
  };

  const totalRevenue = orders.filter(o => o.status === 'Hoàn thành').reduce((sum, o) => sum + o.total, 0);

  const filteredOrders = orders.filter(order => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return order.customerInfo.name.toLowerCase().includes(query) || 
           order.customerInfo.phone.includes(query) ||
           order.id.toLowerCase().includes(query);
  });

  const notifications = [
    ...(formNotifications.newOrder ? orders.filter(o => o.status === 'Chờ xử lý').map(o => ({
      id: `order-${o.id}`,
      type: 'new-order',
      title: 'Đơn hàng mới',
      message: `Đơn hàng #${o.id.substring(0,8)} đang chờ xử lý.`,
      time: o.date
    })) : []),
    ...(formNotifications.lowStock ? products.filter(p => p.stock > 0 && p.stock <= 5).map(p => ({
      id: `low-${p.id}`,
      type: 'low-stock',
      title: 'Sắp hết hàng',
      message: `${p.name} chỉ còn ${p.stock} sản phẩm.`,
      time: 'Hôm nay'
    })) : []),
    ...(formNotifications.lowStock ? products.filter(p => p.stock === 0).map(p => ({
      id: `out-${p.id}`,
      type: 'out-of-stock',
      title: 'Hết hàng',
      message: `${p.name} đã hết hàng.`,
      time: 'Hôm nay'
    })) : [])
  ];

  return (
    <div className="flex h-screen overflow-hidden text-on-surface bg-surface font-body selection:bg-primary selection:text-on-primary antialiased">
      {/* SideNavBar */}
      <nav className="bg-surface-container-lowest h-screen w-64 fixed left-0 top-0 flex flex-col ambient-shadow z-40">
        <div className="p-6 pb-2">
          <h1 className="text-lg font-black text-primary font-headline tracking-tighter">Bảng Quản Trị</h1>
          <p className="text-xs text-on-surface-variant font-label mt-1">Hệ thống điều khiển</p>
        </div>
        
        <div className="mt-8 flex-1 px-2 space-y-1">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 font-headline text-sm font-semibold transition-colors rounded-lg text-left ${activeTab === 'dashboard' ? 'text-primary bg-primary-container/10 border-l-4 border-primary rounded-l-none' : 'text-on-surface-variant hover:bg-surface-container'}`}>
            <LayoutDashboard size={20} fill={activeTab === 'dashboard' ? "currentColor" : "none"} className={activeTab === 'dashboard' ? "opacity-80" : ""} /> Tổng quan
          </button>
          <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center gap-3 px-4 py-3 font-headline text-sm font-semibold transition-colors rounded-lg text-left ${activeTab === 'orders' ? 'text-primary bg-primary-container/10 border-l-4 border-primary rounded-l-none' : 'text-on-surface-variant hover:bg-surface-container'}`}>
            <Receipt size={20} fill={activeTab === 'orders' ? "currentColor" : "none"} className={activeTab === 'orders' ? "opacity-80" : ""} /> Đơn hàng
          </button>
          <button onClick={() => setActiveTab('reports')} className={`w-full flex items-center gap-3 px-4 py-3 font-headline text-sm font-semibold transition-colors rounded-lg text-left ${activeTab === 'reports' ? 'text-primary bg-primary-container/10 border-l-4 border-primary rounded-l-none' : 'text-on-surface-variant hover:bg-surface-container'}`}>
            <BarChart size={20} fill={activeTab === 'reports' ? "currentColor" : "none"} className={activeTab === 'reports' ? "opacity-80" : ""} /> Báo cáo
          </button>
          <button onClick={() => setActiveTab('inventory')} className={`w-full flex items-center gap-3 px-4 py-3 font-headline text-sm font-semibold transition-colors rounded-lg text-left ${activeTab === 'inventory' ? 'text-primary bg-primary-container/10 border-l-4 border-primary rounded-l-none' : 'text-on-surface-variant hover:bg-surface-container'}`}>
            <Package size={20} fill={activeTab === 'inventory' ? "currentColor" : "none"} className={activeTab === 'inventory' ? "opacity-80" : ""} /> Kho hàng
          </button>
          <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-3 px-4 py-3 font-headline text-sm font-semibold transition-colors rounded-lg text-left ${activeTab === 'settings' ? 'text-primary bg-primary-container/10 border-l-4 border-primary rounded-l-none' : 'text-on-surface-variant hover:bg-surface-container'}`}>
            <Settings size={20} fill={activeTab === 'settings' ? "currentColor" : "none"} className={activeTab === 'settings' ? "opacity-80" : ""} /> Cài đặt
          </button>
        </div>

        <div className="p-4 border-t border-outline-variant/30 mt-auto">
          <button 
            onClick={() => setView('catalog')}
            className="w-full mb-4 text-primary hover:text-on-primary-container font-label text-sm flex items-center justify-center gap-2 py-2 bg-primary/10 rounded-lg transition-colors"
          >
            Trở về cửa hàng
          </button>
          <div className="flex items-center gap-3">
            <img alt="Admin" className="w-10 h-10 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfBjVlmfylUSlFU5OF3JUmB0ohWHssqaosA34YoUIA8bWV70fYs7t2ISDwnY79Nj2uCAHaQBw-K9TsKkZhHC1c0oAUypn4xOm7IketpCYgjN5-ONpR1gCJqufeKMTx29_qROl6R0DIWH4cVtMDxgad-1XYfEBIPCrLDy9-xdSlGnVb5NXycp8ZhLIvbDeJRGisLQv03THq-t_AD2YYngRoDgQA1oHCoD3sVBOvaxoeH_rQwRoOAPbJi38LgzgkBLwqp0H4Q7-IY_w" />
            <div>
              <p className="text-sm font-semibold font-headline text-on-surface">Alex Chen</p>
              <p className="text-xs text-on-surface-variant font-label">Quản trị viên cấp cao</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 ml-64 h-screen overflow-y-auto pb-20">
        <header className="sticky top-0 z-30 bg-surface-container-lowest ambient-shadow px-10 py-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold font-headline text-primary tracking-tight">Giao Diện Điều Khiển Hệ Thống</h2>
            <p className="text-sm text-on-surface-variant font-label mt-1">Tổng quan hoạt động theo thời gian thực</p>
          </div>
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="bg-surface-container-highest p-2 rounded-full hover:bg-primary-fixed transition-colors text-primary relative"
            >
              <Bell size={20} fill="currentColor" />
              {notifications.length > 0 && (
                <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-error rounded-full border-2 border-surface-container-highest"></span>
              )}
            </button>

            {showNotifications && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)}></div>
                <div className="absolute right-0 mt-2 w-80 bg-surface-container-lowest rounded-xl ambient-shadow border border-outline-variant/30 z-50 overflow-hidden animate-in slide-in-from-top-2 duration-200">
                  <div className="p-4 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low/50">
                    <h3 className="font-headline font-bold text-on-surface">Thông báo</h3>
                    <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded-full">{notifications.length} mới</span>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-sm text-on-surface-variant">Không có thông báo mới</div>
                    ) : (
                      <div className="divide-y divide-outline-variant/20">
                        {notifications.map((notif) => (
                          <div key={notif.id} className="p-4 hover:bg-surface-container-low/50 transition-colors cursor-pointer flex gap-3">
                            <div className="mt-1">
                              {notif.type === 'new-order' && <ShoppingBag size={16} className="text-primary" />}
                              {(notif.type === 'low-stock' || notif.type === 'out-of-stock') && <AlertTriangle size={16} className={notif.type === 'out-of-stock' ? 'text-error' : 'text-amber-500'} />}
                            </div>
                            <div>
                              <p className="font-bold text-sm text-on-surface">{notif.title}</p>
                              <p className="text-xs text-on-surface-variant mt-0.5">{notif.message}</p>
                              <p className="text-[10px] text-on-surface-variant/70 mt-1">{notif.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="p-3 border-t border-outline-variant/30 text-center bg-surface-container-low/30">
                     <button onClick={() => setShowNotifications(false)} className="text-xs font-bold text-primary hover:text-primary/80 transition-colors">Đóng</button>
                  </div>
                </div>
              </>
            )}
          </div>
        </header>

        <div className="px-10 py-8 max-w-[1600px] mx-auto space-y-10">
          {activeTab === 'dashboard' && (
            <>
              {/* Stats Grid */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-surface-container-lowest rounded-xl p-6 ambient-shadow relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary-fixed rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-primary-container/20 p-3 rounded-full text-primary">
                      <Banknote fill="currentColor" size={24} />
                    </div>
                    <span className="text-xs font-bold text-primary flex items-center gap-1 bg-primary-fixed/50 px-2 py-1 rounded-full"><TrendingUp size={14} /> +12.5%</span>
                  </div>
                  <h3 className="text-on-surface-variant text-sm font-label mb-1">Doanh thu từ đơn Hoàn thành</h3>
                  <p className="text-3xl font-headline font-bold text-primary tracking-tight">{formatCurrency(totalRevenue)}</p>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-6 ambient-shadow relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary-fixed rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-tertiary-fixed-dim/30 p-3 rounded-full text-tertiary">
                      <ShoppingBag fill="currentColor" size={24} />
                    </div>
                    <span className="text-xs font-bold text-primary flex items-center gap-1 bg-primary-fixed/50 px-2 py-1 rounded-full"><TrendingUp size={14} /> +8.2%</span>
                  </div>
                  <h3 className="text-on-surface-variant text-sm font-label mb-1">Tổng Đơn Hàng</h3>
                  <p className="text-3xl font-headline font-bold text-primary tracking-tight">{orders.length}</p>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-6 ambient-shadow relative overflow-hidden border-l-4 border-l-error">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-error-container/50 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-error-container p-3 rounded-full text-error">
                      <AlertTriangle fill="currentColor" size={24} />
                    </div>
                    <span className="text-xs font-bold text-error flex items-center gap-1 bg-error-container px-2 py-1 rounded-full">Cần Xử Lý</span>
                  </div>
                  <h3 className="text-on-surface-variant text-sm font-label mb-1">Đơn Chờ Xử Lý</h3>
                  <p className="text-3xl font-headline font-bold text-error tracking-tight">{orders.filter(o => o.status === 'Chờ xử lý').length} Đơn</p>
                </div>
              </section>

              <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* Top Products */}
                 <div className="bg-surface-container-lowest rounded-xl p-6 ambient-shadow">
                    <h4 className="font-headline font-bold text-lg text-on-surface mb-6 border-b border-outline/10 pb-4">Top Sản Phẩm Bán Chạy</h4>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-surface-container-low rounded-lg shrink-0 flex items-center justify-center font-bold text-lg text-primary">1</div>
                        <div className="flex-1">
                          <p className="font-semibold text-on-surface line-clamp-1">iPhone 16 Pro Max 256GB</p>
                          <p className="text-sm text-on-surface-variant">Đã bán: 124</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-surface-container-low rounded-lg shrink-0 flex items-center justify-center font-bold text-lg text-on-surface-variant">2</div>
                        <div className="flex-1">
                          <p className="font-semibold text-on-surface line-clamp-1">Samsung Galaxy S25 Ultra</p>
                          <p className="text-sm text-on-surface-variant">Đã bán: 89</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-surface-container-low rounded-lg shrink-0 flex items-center justify-center font-bold text-lg text-on-surface-variant">3</div>
                        <div className="flex-1">
                          <p className="font-semibold text-on-surface line-clamp-1">iPad Pro M4 11-inch</p>
                          <p className="text-sm text-on-surface-variant">Đã bán: 56</p>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => setActiveTab('reports')} className="w-full mt-6 py-2 text-sm font-bold text-primary bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors">Xem toàn bộ báo cáo</button>
                 </div>

                 {/* System Activity */}
                 <div className="bg-surface-container-lowest rounded-xl p-6 ambient-shadow">
                    <h4 className="font-headline font-bold text-lg text-on-surface mb-6 border-b border-outline/10 pb-4">Hoạt Động Hệ Thống</h4>
                    <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-outline/30 before:to-transparent">
                      <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-primary-container text-on-primary-container shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow">
                          <Check size={16} />
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-lg bg-surface-container-low">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-sm text-on-surface">Cập nhật kho hàng</span>
                            <span className="text-xs text-on-surface-variant">10 p trước</span>
                          </div>
                          <div className="text-sm text-on-surface-variant line-clamp-1">Đã nhập thêm 50 iPhone 16 Pro Max.</div>
                        </div>
                      </div>
                      <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-tertiary-container text-on-tertiary-container shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow">
                          <Receipt size={16} />
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-lg bg-surface-container-low">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-sm text-on-surface">Đơn hàng lớn</span>
                            <span className="text-xs text-on-surface-variant">1h trước</span>
                          </div>
                          <div className="text-sm text-on-surface-variant line-clamp-1">Phát sinh đơn hàng trị giá trên 50 triệu.</div>
                        </div>
                      </div>
                    </div>
                 </div>
              </section>
            </>
          )}

          {activeTab === 'orders' && (
            <section className="bg-surface-container-lowest rounded-xl p-8 ambient-shadow">
              <div className="flex space-x-8 mb-8 border-b border-surface-variant pb-2">
                <button className="text-primary font-headline font-bold text-lg border-b-2 border-primary pb-2 px-1">Lịch sử Đơn Hàng</button>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h4 className="font-headline font-bold text-xl text-primary">Tất cả đơn hàng</h4>
                  <div className="flex gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-2.5 text-on-surface-variant" size={16} />
                      <input 
                        className="bg-surface-container-highest border-none rounded-full py-2 pl-9 pr-4 text-sm font-label text-on-surface focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all w-64 ghost-border outline-none" 
                        placeholder="Tìm kiếm theo Tên KH, SĐT..." type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <button className="bg-surface-container-lowest p-2 rounded-full ghost-border text-primary hover:bg-surface-container-highest transition-colors">
                      <Filter size={20} />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredOrders.length === 0 ? (
                    <div className="text-center py-10 text-on-surface-variant">Không tìm thấy đơn hàng nào.</div>
                  ) : (
                    filteredOrders.map(order => (
                      <div key={order.id} className="bg-surface-container-lowest p-5 rounded-lg flex items-center justify-between ambient-shadow hover:shadow-md transition-shadow border border-outline/10">
                        <div className="flex items-center gap-6">
                          <div className="w-12 h-12 bg-surface-container-highest rounded-full flex items-center justify-center text-on-surface-variant font-headline font-bold">
                            <Receipt size={24} />
                          </div>
                          <div className="grid grid-cols-[1.5fr_1.5fr_1fr] gap-x-12">
                            <div>
                              <p className="font-headline font-bold text-primary flex items-center gap-2">
                                {order.id}
                                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold font-label ${getStatusColorClass(order.status)}`}>
                                  {getStatusIcon(order.status)} {order.status}
                                </span>
                              </p>
                              <p className="text-sm text-on-surface-variant font-label mt-1">{order.customerInfo.name} • {order.items.reduce((acc, item) => acc + item.quantity, 0)} sản phẩm</p>
                            </div>
                            <div>
                              <p className="font-headline font-semibold text-on-surface">{order.customerInfo.phone}</p>
                              <p className="text-sm text-on-surface-variant font-label mt-1 truncate">{order.customerInfo.address}</p>
                            </div>
                            <div className="text-right">
                               <p className="font-headline font-bold text-primary text-lg">{formatCurrency(order.total)}</p>
                               <p className="text-xs text-on-surface-variant mt-1">{order.date}</p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Status Management Actions */}
                        <div className="flex flex-col items-end gap-2 ml-4 border-l border-outline/20 pl-6 shrink-0">
                          <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">Cập nhật</span>
                          <div className="flex gap-2">
                              <select 
                                value={order.status}
                                onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                                className="bg-surface-container-low border border-outline-variant/30 text-on-surface font-label text-xs font-semibold rounded-lg focus:ring-2 focus:ring-primary py-1.5 px-3 cursor-pointer outline-none transition-all hover:bg-surface-container-highest"
                              >
                                <option value="Chờ xử lý">Chờ xử lý</option>
                                <option value="Đang giao">Đang giao</option>
                                <option value="Hoàn thành">Hoàn thành</option>
                                <option value="Đã hủy">Đã hủy</option>
                              </select>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </section>
          )}

          {activeTab === 'reports' && (
            <section className="space-y-6">
              <div className="flex space-x-8 mb-6 border-b border-surface-variant pb-2">
                <button className="text-primary font-headline font-bold text-lg border-b-2 border-primary pb-2 px-1">Báo cáo & Thống kê</button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* Revenue Chart mock */}
                 <div className="bg-surface-container-lowest rounded-xl p-6 ambient-shadow">
                    <h4 className="font-headline font-bold text-lg text-on-surface mb-6 border-b border-outline/10 pb-4">
                      Doanh Thu: {formatCurrency(reportData[selectedReportDay].revenue)} ({reportData[selectedReportDay].day})
                    </h4>
                    <div className="h-64 flex items-end justify-between gap-2 border-b border-l border-outline/30 pb-2 pl-2 relative">
                      {/* Grid lines */}
                      <div className="absolute left-2 right-0 bottom-1/4 h-px bg-outline/10"></div>
                      <div className="absolute left-2 right-0 bottom-2/4 h-px bg-outline/10"></div>
                      <div className="absolute left-2 right-0 bottom-3/4 h-px bg-outline/10"></div>
                      
                      {reportData.map((data, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedReportDay(index)}
                          className={`w-full transition-colors rounded-t-sm relative group outline-none ${
                            selectedReportDay === index 
                              ? 'bg-primary/80 ring-2 ring-primary ring-offset-2 ring-offset-surface-container-lowest' 
                              : 'bg-primary/20 hover:bg-primary/40'
                          }`}
                          style={{ height: `${data.percentage}%` }}
                        >
                           <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface-container text-on-surface p-1.5 rounded text-[10px] font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                              {formatCurrency(data.revenue)}
                           </div>
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-on-surface-variant font-label">
                      {reportData.map((data, index) => (
                        <span 
                          key={index} 
                          className={`cursor-pointer transition-colors ${selectedReportDay === index ? 'text-primary font-bold' : 'hover:text-primary'}`}
                          onClick={() => setSelectedReportDay(index)}
                        >
                          {data.day}
                        </span>
                      ))}
                    </div>
                 </div>

                 {/* Order Status Breakdown */}
                 <div className="bg-surface-container-lowest rounded-xl p-6 ambient-shadow">
                    <h4 className="font-headline font-bold text-lg text-on-surface mb-6 border-b border-outline/10 pb-4">Tỷ Lệ Trạng Thái Đơn Hàng</h4>
                    <div className="space-y-6">
                      <div>
                        <div className="flex justify-between text-sm font-semibold mb-2">
                          <span className="text-secondary flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-secondary"></div> Hoàn thành</span>
                          <span>65%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                          <div className="h-full bg-secondary rounded-full" style={{width: '65%'}}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm font-semibold mb-2">
                          <span className="text-tertiary flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-tertiary"></div> Đang giao</span>
                          <span>20%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                          <div className="h-full bg-tertiary rounded-full" style={{width: '20%'}}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm font-semibold mb-2">
                          <span className="text-error flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-error"></div> Chờ xử lý</span>
                          <span>10%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                          <div className="h-full bg-error rounded-full" style={{width: '10%'}}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm font-semibold mb-2">
                          <span className="text-outline flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-outline"></div> Đã hủy</span>
                          <span>5%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                          <div className="h-full bg-outline rounded-full" style={{width: '5%'}}></div>
                        </div>
                      </div>
                    </div>
                 </div>
              </div>
            </section>
          )}

          {activeTab === 'inventory' && (
            <section className="space-y-6 animate-in fade-in duration-300">
              <div className="flex justify-between items-center mb-6 border-b border-surface-variant pb-2">
                <button className="text-primary font-headline font-bold text-lg border-b-2 border-primary pb-2 px-1">Danh sách sản phẩm</button>
                <div className="flex gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 text-on-surface-variant" size={16} />
                    <input 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-surface-container-highest border-none rounded-full py-2 pl-9 pr-4 text-sm font-label text-on-surface focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all w-64 ghost-border outline-none" 
                      placeholder="Tìm kiếm sản phẩm..." type="text"
                    />
                  </div>
                  <button onClick={() => setShowAddProduct(true)} className="bg-primary text-on-primary font-headline font-semibold text-sm px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2">
                    <Plus size={16} /> Thêm sản phẩm
                  </button>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-xl ambient-shadow overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-high text-on-surface-variant font-label text-xs uppercase tracking-wider">
                      <th className="p-4 font-semibold">Sản phẩm</th>
                      <th className="p-4 font-semibold">Danh mục</th>
                      <th className="p-4 font-semibold">Giá bán</th>
                      <th className="p-4 font-semibold">Tồn kho</th>
                      <th className="p-4 font-semibold text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline/10 text-sm font-body">
                    {products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).map(product => (
                      <tr key={product.id} className="hover:bg-surface-container-low/50 transition-colors group">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover bg-surface-container-high" />
                            <div>
                              <p className="font-semibold text-on-surface line-clamp-1">{product.name}</p>
                              <p className="text-xs text-on-surface-variant line-clamp-1">{product.variant}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                           <span className="px-2.5 py-1 bg-surface-container-high rounded-full text-xs font-semibold text-on-surface-variant">
                             {product.category}
                           </span>
                        </td>
                        <td className="p-4 font-semibold text-primary">{product.price}</td>
                        <td className="p-4">
                          <span className={`font-semibold ${product.stock > 10 ? 'text-green-600' : product.stock > 0 ? 'text-amber-500' : 'text-error'}`}>
                            {product.stock}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button onClick={() => setEditingProduct(product)} className="text-primary hover:bg-primary/10 p-2 rounded-lg transition-colors inline-block tooltip-trigger">
                            <Edit size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeTab === 'settings' && (
            <section className="space-y-6 animate-in fade-in duration-300">
              <div className="flex space-x-8 mb-6 border-b border-surface-variant pb-2">
                <button className="text-primary font-headline font-bold text-lg border-b-2 border-primary pb-2 px-1">Cài đặt Hệ thống</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* General Settings */}
                <div className="bg-surface-container-lowest rounded-xl p-6 ambient-shadow relative">
                  <h4 className="font-headline font-bold text-lg text-on-surface mb-6 border-b border-outline/10 pb-4">Thông tin cửa hàng</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-label font-bold text-on-surface-variant mb-1">Tên cửa hàng</label>
                      <input 
                        type="text" 
                        value={formStoreName} 
                        onChange={(e) => setFormStoreName(e.target.value)}
                        className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2 px-3 outline-none transition-all" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-label font-bold text-on-surface-variant mb-1">Số điện thoại liên hệ</label>
                      <input 
                        type="text" 
                        value={formStorePhone} 
                        onChange={(e) => setFormStorePhone(e.target.value)}
                        className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2 px-3 outline-none transition-all" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-label font-bold text-on-surface-variant mb-1">Địa chỉ chính</label>
                      <input 
                        type="text" 
                        value={formStoreAddress} 
                        onChange={(e) => setFormStoreAddress(e.target.value)}
                        className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2 px-3 outline-none transition-all" 
                      />
                    </div>
                    <div className="flex items-center gap-4 mt-4 pt-2">
                       <button onClick={() => handleSaveStoreInfo('storeInfo')} className="px-4 py-2 bg-primary text-on-primary font-bold rounded-lg hover:bg-primary/90 transition-colors">
                         Lưu thay đổi
                       </button>
                       {saveSuccess === 'storeInfo' && (
                         <span className="text-secondary font-semibold text-sm flex items-center gap-1 animate-in fade-in zoom-in duration-300">
                           <Check size={16} /> Đã lưu thành công!
                         </span>
                       )}
                    </div>
                  </div>
                </div>

                {/* Notification Settings */}
                <div className="bg-surface-container-lowest rounded-xl p-6 ambient-shadow relative">
                  <div className="flex justify-between items-center mb-6 border-b border-outline/10 pb-4">
                     <h4 className="font-headline font-bold text-lg text-on-surface">Cấu hình thông báo</h4>
                     <div className="flex items-center gap-3">
                       {saveSuccess === 'notifications' && (
                         <span className="text-secondary font-semibold text-xs flex items-center gap-1 animate-in fade-in zoom-in duration-300">
                           <Check size={14} /> Đã lưu!
                         </span>
                       )}
                       <button onClick={() => handleSaveStoreInfo('notifications')} className="px-3 py-1.5 text-xs bg-primary text-on-primary font-bold rounded-lg hover:bg-primary/90 transition-colors">
                         Lưu cài đặt
                       </button>
                     </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-sm text-on-surface">Thông báo đơn hàng mới</p>
                        <p className="text-xs text-on-surface-variant">Gửi email & push notification khi có đơn.</p>
                      </div>
                      <div 
                        className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors ${formNotifications.newOrder ? 'bg-primary' : 'bg-surface-container-high'}`}
                        onClick={() => setFormNotifications(prev => ({...prev, newOrder: !prev.newOrder}))}
                      >
                        <div className={`w-4 h-4 rounded-full absolute top-1 transition-all ${formNotifications.newOrder ? 'right-1 bg-white' : 'left-1 bg-on-surface-variant'}`}></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-sm text-on-surface">Cảnh báo tồn kho</p>
                        <p className="text-xs text-on-surface-variant">Thông báo khi sản phẩm sắp hết hàng (&lt;5).</p>
                      </div>
                      <div 
                        className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors ${formNotifications.lowStock ? 'bg-primary' : 'bg-surface-container-high'}`}
                        onClick={() => setFormNotifications(prev => ({...prev, lowStock: !prev.lowStock}))}
                      >
                        <div className={`w-4 h-4 rounded-full absolute top-1 transition-all ${formNotifications.lowStock ? 'right-1 bg-white' : 'left-1 bg-on-surface-variant'}`}></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-sm text-on-surface">Báo cáo tự động</p>
                        <p className="text-xs text-on-surface-variant">Gửi báo cáo doanh thu mỗi sáng thứ Hai.</p>
                      </div>
                      <div 
                        className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors ${formNotifications.autoReport ? 'bg-primary' : 'bg-surface-container-high'}`}
                        onClick={() => setFormNotifications(prev => ({...prev, autoReport: !prev.autoReport}))}
                      >
                        <div className={`w-4 h-4 rounded-full absolute top-1 transition-all ${formNotifications.autoReport ? 'right-1 bg-white' : 'left-1 bg-on-surface-variant'}`}></div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </section>
          )}
        </div>
      </main>

      {/* Add Product Modal */}
      {showAddProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowAddProduct(false)}></div>
          <div className="bg-surface-container-lowest rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative z-10 ambient-shadow animate-in fade-in zoom-in-95 duration-200">
            <div className="sticky top-0 bg-surface-container-lowest border-b border-outline-variant/30 px-6 py-4 flex justify-between items-center z-20">
              <h3 className="font-headline font-bold text-xl text-on-surface">Thêm sản phẩm mới</h3>
              <button 
                onClick={() => setShowAddProduct(false)} 
                className="p-2 rounded-full hover:bg-surface-container transition-colors text-on-surface-variant"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1">
                  <label className="text-sm font-label font-bold text-on-surface-variant">Tên sản phẩm *</label>
                  <input 
                    type="text" 
                    value={newProduct.name || ''}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    placeholder="VD: iPhone 16 Pro Max"
                    className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2.5 px-3 outline-none transition-all" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-label font-bold text-on-surface-variant">Danh mục</label>
                  <select 
                    value={newProduct.category || ''}
                    onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                    className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2.5 px-3 outline-none transition-all"
                  >
                    <option>Điện thoại</option>
                    <option>Máy tính bảng</option>
                    <option>Sạc dự phòng</option>
                    <option>Cáp sạc, Củ sạc</option>
                    <option>Ốp lưng, Bao da</option>
                    <option>Âm thanh, Tai nghe</option>
                    <option>Hàng cũ</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-label font-bold text-on-surface-variant">Giá bán *</label>
                  <input 
                    type="text" 
                    value={newProduct.price || ''}
                    onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                    placeholder="VD: 29.590.000đ"
                    className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2.5 px-3 outline-none transition-all" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-label font-bold text-on-surface-variant">Giá cũ (nếu có)</label>
                  <input 
                    type="text" 
                    value={newProduct.oldPrice || ''}
                    onChange={(e) => setNewProduct({...newProduct, oldPrice: e.target.value})}
                    placeholder="VD: 34.000.000đ"
                    className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2.5 px-3 outline-none transition-all" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-label font-bold text-on-surface-variant">Tồn kho ban đầu</label>
                  <input 
                    type="number" 
                    value={newProduct.stock || 0}
                    onChange={(e) => setNewProduct({...newProduct, stock: parseInt(e.target.value) || 0})}
                    className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2.5 px-3 outline-none transition-all" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-label font-bold text-on-surface-variant">URL Hình ảnh</label>
                  <input 
                    type="text" 
                    value={newProduct.image || ''}
                    onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                    placeholder="https://..."
                    className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2.5 px-3 outline-none transition-all" 
                  />
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-outline-variant/30 flex justify-end gap-3 bg-surface-container-lowest sticky bottom-0 z-20 rounded-b-2xl">
              <button 
                onClick={() => setShowAddProduct(false)}
                className="px-5 py-2.5 font-bold font-label rounded-lg border border-outline-variant/50 text-on-surface-variant hover:bg-surface-container transition-colors"
              >
                Hủy
              </button>
              <button 
                onClick={handleAddProduct}
                disabled={!newProduct.name || !newProduct.price}
                className="px-5 py-2.5 font-bold font-label rounded-lg bg-primary text-on-primary hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Plus size={18} /> Xác nhận thêm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setEditingProduct(null)}></div>
          <div className="bg-surface-container-lowest rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative z-10 ambient-shadow animate-in fade-in zoom-in-95 duration-200">
            <div className="sticky top-0 bg-surface-container-lowest border-b border-outline-variant/30 px-6 py-4 flex justify-between items-center z-20">
              <h3 className="font-headline font-bold text-xl text-on-surface">Cập nhật sản phẩm</h3>
              <button 
                onClick={() => setEditingProduct(null)} 
                className="p-2 rounded-full hover:bg-surface-container transition-colors text-on-surface-variant"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1">
                  <label className="text-sm font-label font-bold text-on-surface-variant">Tên sản phẩm *</label>
                  <input 
                    type="text" 
                    value={editingProduct.name || ''}
                    onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                    placeholder="VD: iPhone 16 Pro Max"
                    className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2.5 px-3 outline-none transition-all" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-label font-bold text-on-surface-variant">Danh mục</label>
                  <select 
                    value={editingProduct.category || ''}
                    onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})}
                    className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2.5 px-3 outline-none transition-all"
                  >
                    <option>Điện thoại</option>
                    <option>Máy tính bảng</option>
                    <option>Sạc dự phòng</option>
                    <option>Cáp sạc, Củ sạc</option>
                    <option>Ốp lưng, Bao da</option>
                    <option>Âm thanh, Tai nghe</option>
                    <option>Hàng cũ</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-label font-bold text-on-surface-variant">Giá bán *</label>
                  <input 
                    type="text" 
                    value={editingProduct.price || ''}
                    onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})}
                    placeholder="VD: 29.590.000đ"
                    className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2.5 px-3 outline-none transition-all" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-label font-bold text-on-surface-variant">Giá cũ (nếu có)</label>
                  <input 
                    type="text" 
                    value={editingProduct.oldPrice || ''}
                    onChange={(e) => setEditingProduct({...editingProduct, oldPrice: e.target.value})}
                    placeholder="VD: 34.000.000đ"
                    className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2.5 px-3 outline-none transition-all" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-label font-bold text-on-surface-variant">Tồn kho ban đầu</label>
                  <input 
                    type="number" 
                    value={editingProduct.stock || 0}
                    onChange={(e) => setEditingProduct({...editingProduct, stock: parseInt(e.target.value) || 0})}
                    className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2.5 px-3 outline-none transition-all" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-label font-bold text-on-surface-variant">URL Hình ảnh</label>
                  <input 
                    type="text" 
                    value={editingProduct.image || ''}
                    onChange={(e) => setEditingProduct({...editingProduct, image: e.target.value})}
                    placeholder="https://..."
                    className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2.5 px-3 outline-none transition-all" 
                  />
                </div>
                <div className="space-y-1 md:col-span-2">
                  <label className="text-sm font-label font-bold text-on-surface-variant">Màu sắc (phân cách dấu phẩy)</label>
                  <input 
                    type="text" 
                    value={editingProduct.colors ? editingProduct.colors.map(c => c.name).join(', ') : ''}
                    onChange={(e) => {
                      const colors = e.target.value.split(',').map(name => ({ name: name.trim(), hex: '#cccccc' })).filter(c => c.name);
                      setEditingProduct({...editingProduct, colors: colors});
                    }}
                    placeholder="VD: Đen, Trắng"
                    className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-label rounded-lg focus:ring-2 focus:ring-primary py-2.5 px-3 outline-none transition-all" 
                  />
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-outline-variant/30 flex justify-end gap-3 bg-surface-container-lowest sticky bottom-0 z-20 rounded-b-2xl">
              <button 
                onClick={() => setEditingProduct(null)}
                className="px-5 py-2.5 font-bold font-label rounded-lg border border-outline-variant/50 text-on-surface-variant hover:bg-surface-container transition-colors"
              >
                Hủy
              </button>
              <button 
                onClick={handleUpdateProduct}
                disabled={!editingProduct.name || !editingProduct.price}
                className="px-5 py-2.5 font-bold font-label rounded-lg bg-primary text-on-primary hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Check size={18} /> Lưu thay đổi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
