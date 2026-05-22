import { useState } from 'react';
import { Search, ArrowRight, X, ChevronLeft, ChevronRight, Smartphone, BatteryCharging, Zap, ShieldCheck, Headphones, RefreshCcw, Archive, Percent, Newspaper, Tablet, Edit } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useProduct } from '../contexts/ProductContext';
import { useRole } from '../contexts/RoleContext';
import { useCart } from '../contexts/CartContext';

const PROMOTIONS = [
  {
    id: 1,
    title: 'Đại tiệc công nghệ - Giảm đến 50%',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=800&h=400',
    description: 'Hàng ngàn sản phẩm công nghệ đang được giảm giá sập sàn. Cơ hội sắm sửa thiết bị mới với mức giá ưu đãi nhất năm.',
    date: 'Diễn ra đến hết 31/12'
  },
  {
    id: 2,
    title: 'Thu cũ đổi mới - Trợ giá thêm 2 triệu',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=800&h=400',
    description: 'Lên đời điện thoại chưa bao giờ dễ dàng như vậy. Mang máy cũ đến cửa hàng, đổi ngay máy mới với giá cực hời.',
    date: 'Chương trình dài hạn'
  },
  {
    id: 3,
    title: 'Tuần lễ Apple - Giảm thêm 5% qua thẻ tín dụng',
    image: 'https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&q=80&w=800&h=400',
    description: 'Sở hữu các sản phẩm Apple chính hãng với mức giá hấp dẫn khi thanh toán qua thẻ tín dụng đối tác.',
    date: 'Từ 01/10 đến 07/10'
  }
];

const NEWS = [
  {
    id: 1,
    title: 'iPhone 16 Pro Max ra mắt với những nâng cấp đáng giá nào?',
    image: 'https://images.unsplash.com/photo-1694002621430-8d5eddb954e7?auto=format&fit=crop&q=80&w=800&h=400',
    summary: 'Cùng tìm hiểu về những tính năng mới mẻ trên siêu phẩm iPhone vừa được ra mắt, từ camera đến hiệu năng mạnh mẽ.',
    date: '21 Tháng 5, 2026',
    author: 'Tech Review'
  },
  {
    id: 2,
    title: 'Đánh giá chi tiết Samsung Galaxy S25 Ultra: Vị vua Android thế hệ mới',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=800&h=400',
    summary: 'Bạn đang tìm kiếm một chiếc điện thoại Android có khả năng nhiếp ảnh xuất sắc? Sự lựa chọn hôm nay chắc chắn không làm bạn thất vọng.',
    date: '18 Tháng 5, 2026',
    author: 'Mobile Experts'
  },
  {
    id: 3,
    title: 'Top 5 sạc dự phòng đáng mua nhất cho những chuyến du lịch',
    image: 'https://images.unsplash.com/photo-1609081524932-4bfade64a274?auto=format&fit=crop&q=80&w=800&h=400',
    summary: 'Đảm bảo thiết bị của bạn luôn tràn trề năng lượng cùng danh sách các loại sạc dự phòng dung lượng lớn, sạc nhanh.',
    date: '15 Tháng 5, 2026',
    author: 'Cẩm nang mua sắm'
  }
];

export default function CatalogPage({ setView }: { setView?: (v: any) => void }) {
  const { isAdmin } = useRole();
  const { addToCart } = useCart();
  const { products } = useProduct();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<{title: string, image: string, content: string, date: string, author?: string} | null>(null);

  const [sortOption, setSortOption] = useState<string>('Nổi bật');
  const [searchQuery, setSearchQuery] = useState('');

  const getPrice = (priceStr: string) => parseInt(priceStr.replace(/\D/g, '')) || 0;

  const filteredProducts = (activeCategory 
    ? products.filter(p => p.category === activeCategory)
    : [...products]
  )
  .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  .sort((a, b) => {
    if (sortOption === 'Giá: Thấp đến Cao') {
      return getPrice(a.price) - getPrice(b.price);
    } else if (sortOption === 'Giá: Cao đến Thấp') {
      return getPrice(b.price) - getPrice(a.price);
    } else if (sortOption === 'Mới nhất') {
      return b.id - a.id;
    }
    return 0; // Nổi bật
  });

  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;

  const displayedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSelectProduct = (product: any) => {
    setSelectedProduct(product);
    setSelectedVariantIdx(0);
    setSelectedColorIdx(0);
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 w-full mt-4">
      <aside className="w-full md:w-[250px] flex-shrink-0 h-auto md:h-fit md:sticky top-24 bg-surface-container-lowest rounded-xl ambient-shadow py-2">
        <nav className="flex flex-col">
          {[
            { icon: <Smartphone size={18} strokeWidth={2.5} />, label: 'Điện thoại' },
            { icon: <Tablet size={18} strokeWidth={2.5} />, label: 'Máy tính bảng' },
            { icon: <BatteryCharging size={18} strokeWidth={2.5} />, label: 'Sạc dự phòng' },
            { icon: <Zap size={18} strokeWidth={2.5} />, label: 'Cáp sạc, Củ sạc' },
            { icon: <ShieldCheck size={18} strokeWidth={2.5} />, label: 'Ốp lưng, Bao da' },
            { icon: <Headphones size={18} strokeWidth={2.5} />, label: 'Âm thanh, Tai nghe' },
            { icon: <RefreshCcw size={18} strokeWidth={2.5} />, label: 'Thu cũ đổi mới' },
            { icon: <Archive size={18} strokeWidth={2.5} />, label: 'Hàng cũ' },
            { icon: <Percent size={18} strokeWidth={2.5} />, label: 'Khuyến mãi' },
            { icon: <Newspaper size={18} strokeWidth={2.5} />, label: 'Tin công nghệ' },
          ].map((item, idx) => (
            <button 
              key={idx} 
              onClick={(e) => {
                e.preventDefault();
                setActiveCategory(prev => prev === item.label ? null : item.label);
                setCurrentPage(1);
              }}
              className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors group text-on-surface ${
                activeCategory === item.label ? 'bg-surface-container-high' : 'hover:bg-surface-container-low'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`transition-colors ${activeCategory === item.label ? 'text-[#d70018]' : 'text-on-surface-variant group-hover:text-[#d70018]'}`}>{item.icon}</span>
                <span className={`font-label text-sm font-bold transition-colors ${activeCategory === item.label ? 'text-[#d70018]' : 'group-hover:text-[#d70018]'}`}>{item.label}</span>
              </div>
              <ChevronRight size={16} className={`transition-colors ${activeCategory === item.label ? 'text-[#d70018]' : 'text-outline-variant group-hover:text-[#d70018]'}`} />
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 w-full flex flex-col">
        {activeCategory === 'Khuyến mãi' ? (
          <div className="flex flex-col gap-6 w-full animate-in fade-in duration-300">
            <h2 className="font-headline text-3xl font-bold text-on-surface mb-2">Khuyến mãi & Ưu đãi</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {PROMOTIONS.map((promo) => (
                <article key={promo.id} className="bg-surface-container-lowest rounded-xl overflow-hidden ambient-shadow flex flex-col group transition-all hover:-translate-y-1">
                  <div className="aspect-[2/1] overflow-hidden relative">
                    <img src={promo.image} alt={promo.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-headline font-bold text-lg text-on-surface mb-2 group-hover:text-[#d70018] transition-colors">{promo.title}</h3>
                    <p className="font-body text-sm text-on-surface-variant mb-4 line-clamp-2 leading-relaxed">{promo.description}</p>
                    <div className="mt-auto flex justify-between items-center">
                      <span className="font-label text-xs font-semibold px-2.5 py-1 bg-[#d70018]/10 text-[#d70018] rounded-md">{promo.date}</span>
                      <button onClick={() => setSelectedArticle({ title: promo.title, image: promo.image, content: promo.description, date: promo.date })} className="text-sm font-label font-bold text-primary hover:text-primary-container transition-colors">Xem chi tiết</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : activeCategory === 'Tin công nghệ' ? (
          <div className="flex flex-col gap-6 w-full animate-in fade-in duration-300">
            <h2 className="font-headline text-3xl font-bold text-on-surface mb-2">Tin công nghệ mới nhất</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {NEWS.map((newsItem) => (
                <article key={newsItem.id} onClick={() => setSelectedArticle({ title: newsItem.title, image: newsItem.image, content: newsItem.summary, date: newsItem.date, author: newsItem.author })} className="bg-surface-container-lowest rounded-xl overflow-hidden ambient-shadow flex flex-col group cursor-pointer transition-all hover:-translate-y-1">
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img src={newsItem.image} alt={newsItem.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-label text-[10px] uppercase font-bold text-on-surface-variant">{newsItem.author}</span>
                      <span className="w-1 h-1 rounded-full bg-outline-variant/50"></span>
                      <span className="font-label text-[10px] text-on-surface-variant">{newsItem.date}</span>
                    </div>
                    <h3 className="font-headline font-semibold text-base text-on-surface mb-2 line-clamp-2 leading-snug group-hover:text-primary transition-colors">{newsItem.title}</h3>
                    <p className="font-body text-sm text-on-surface-variant line-clamp-2 leading-relaxed mt-auto">{newsItem.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : activeCategory === 'Thu cũ đổi mới' ? (
          <div className="flex flex-col gap-6 w-full animate-in fade-in duration-300">
            <div className="bg-surface-container-lowest p-8 rounded-xl ambient-shadow text-center flex flex-col items-center">
              <RefreshCcw size={48} className="text-primary mb-4" />
              <h2 className="font-headline text-3xl font-bold text-on-surface mb-4">Chương trình Thu cũ Đổi mới</h2>
              <p className="font-body text-on-surface-variant max-w-2xl mb-8">
                Lên đời siêu phẩm dễ dàng hơn bao giờ hết. Mang thiết bị cũ của bạn đến hệ thống cửa hàng của chúng tôi để được định giá mức cao nhất thị trường và nhận thêm trợ giá lên đến 2 triệu đồng khi mua máy mới.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl text-left">
                <div className="bg-surface-container-low p-6 rounded-lg text-center">
                  <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center mx-auto mb-4 font-bold text-xl">1</div>
                  <h3 className="font-bold text-on-surface mb-2">Định giá máy cũ</h3>
                  <p className="text-sm text-on-surface-variant">Kiểm tra tình trạng máy và nhận báo giá thu mua ngay lập tức.</p>
                </div>
                <div className="bg-surface-container-low p-6 rounded-lg text-center">
                  <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center mx-auto mb-4 font-bold text-xl">2</div>
                  <h3 className="font-bold text-on-surface mb-2">Chọn máy mới</h3>
                  <p className="text-sm text-on-surface-variant">Lựa chọn chiếc điện thoại bạn muốn lên đời từ danh mục sản phẩm.</p>
                </div>
                <div className="bg-surface-container-low p-6 rounded-lg text-center">
                  <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center mx-auto mb-4 font-bold text-xl">3</div>
                  <h3 className="font-bold text-on-surface mb-2">Bù chênh lệch</h3>
                  <p className="text-sm text-on-surface-variant">Thanh toán khoản chênh lệch và mang máy mới về nhà.</p>
                </div>
              </div>
              <button onClick={() => setActiveCategory(null)} className="mt-8 bg-primary text-on-primary px-6 py-3 rounded-lg font-bold hover:bg-primary-container transition-colors">Xem điện thoại mới ngay</button>
            </div>
          </div>
        ) : (
          <>
            <section className="w-full h-64 rounded-xl hero-gradient relative overflow-hidden mb-8 flex items-center shadow-lg">
          <div className="absolute inset-0 bg-black/10 mix-blend-overlay pointer-events-none"></div>
          <div className="px-10 z-10 w-full md:w-2/3">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-on-primary font-label text-xs font-medium backdrop-blur-md mb-4 border border-white/10">Hàng Mới Về</span>
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-[#ffca2c] tracking-tight mb-4 leading-tight" style={{ letterSpacing: '-0.02em' }}>
              iPhone 15 Pro Max
            </h1>
            <p className="font-body text-primary-fixed mb-6 max-w-md">
              Thiết kế Titan. Chip A17 Pro. Trải nghiệm đỉnh cao của kỹ thuật chế tác.
            </p>
            <button 
              onClick={() => handleSelectProduct(products[0])}
              className="bg-surface-container-lowest text-primary font-headline font-bold py-2.5 px-6 rounded-lg hover:bg-surface-bright transition-colors inline-flex items-center gap-2"
            >
              Khám phá <ArrowRight size={18} />
            </button>
          </div>
          <div className="absolute right-0 bottom-0 h-full w-1/2 hidden md:block">
            <img 
              alt="iPhone 15 Pro Max" 
              className="w-full h-full object-cover object-left-top opacity-90 mix-blend-luminosity" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-MPU9RWSde3Y-qxsyXLzUmfnn3PV-S7oURnDZAbAANlIg8bZygDS-ubX-5m4k-i5hNzlb5SartiQLdfk1lQIbNW2twt_vBMVfHDdxlAMWrJX3NSiEn_sC0_p_hvbDicOvtzT2_qRdWh968104JehroLQd_1PnYBzIhuByWBO5xHQLiO1PMdUDzrtXULsNEafX3crpi25NSljBTU2Jw5WxOHLV22T5Ez8Y4NtpOImZIIyRzF53Q5ai52SUylgDRTtK65_60qLUfoc"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent"></div>
          </div>
        </section>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2 text-on-surface-variant" size={16} />
              <input 
                type="text" 
                placeholder="Tìm kiếm sản phẩm..." 
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="pl-9 pr-4 py-1.5 bg-surface-container border border-outline-variant/30 rounded-lg text-sm font-body outline-none focus:border-primary focus:ring-1 focus:ring-primary w-full sm:w-64 transition-all"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {activeCategory ? (
                <span className="px-3 py-1.5 rounded-full bg-[#d70018]/10 text-[#d70018] border border-[#d70018]/20 font-label text-xs flex items-center gap-1 font-bold">
                  {activeCategory} <button onClick={() => { setActiveCategory(null); setCurrentPage(1); }} className="text-[#d70018]/70 hover:text-[#d70018] hover:bg-[#d70018]/10 rounded-full p-0.5 transition-colors"><X size={14} /></button>
                </span>
              ) : (
                 <span className="font-label text-sm font-semibold text-on-surface whitespace-nowrap">Tất cả ({products.length})</span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-label text-sm text-on-surface-variant">Sắp xếp:</span>
            <select 
              value={sortOption} 
              onChange={(e) => { setSortOption(e.target.value); setCurrentPage(1); }}
              className="bg-surface-container-low border-none text-on-surface font-label text-sm rounded-lg focus:ring-2 focus:ring-[#d70018] py-1.5 pl-3 pr-8 cursor-pointer ghost-border outline-none"
            >
              <option>Nổi bật</option>
              <option>Giá: Thấp đến Cao</option>
              <option>Giá: Cao đến Thấp</option>
              <option>Mới nhất</option>
            </select>
          </div>
        </div>

        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProducts.map((product) => (
              <article key={product.id} onClick={() => handleSelectProduct(product)} className="bg-surface-container-lowest rounded-xl overflow-hidden cursor-pointer group flex flex-col ambient-shadow transition-all duration-300">
              <div className="relative aspect-[4/5] sm:aspect-[4/5] bg-surface-container overflow-hidden">
                {product.badge && (
                  <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-[#d70018]/90 backdrop-blur-md text-white font-label text-[10px] font-bold uppercase tracking-wider z-20 shadow-md">
                    {product.badge}
                  </span>
                )}
                <img 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 relative z-10" 
                  src={product.image}
                  onError={(e) => {
                     (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${product.id + 100}/400/500`;
                  }}
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300 z-10 pointer-events-none"></div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="mb-2 h-14">
                  <h2 className="font-headline font-semibold text-on-surface text-base leading-snug group-hover:text-primary transition-colors line-clamp-2">{product.name}</h2>
                </div>
                <div className="flex items-end gap-2 mb-2">
                  <span className="font-headline font-bold text-primary text-lg leading-none">{product.price}</span>
                  {product.oldPrice && (
                    <span className="font-label text-xs text-outline line-through leading-none mb-0.5">{product.oldPrice}</span>
                  )}
                </div>
                <p className="font-label text-xs text-on-surface-variant mb-4">{product.variant}</p>
                <div className="mt-auto space-y-3">
                  <div className="flex justify-between items-center font-label text-xs text-on-surface-variant border-t border-outline-variant/20 pt-3">
                    <span>Tồn kho: <strong className="text-on-surface">{product.stock}</strong></span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-on-surface-variant/80">{product.colors.length} Màu</span>
                      <div className="flex gap-0.5">
                        {product.colors.slice(0, 3).map((c: any, i: number) => (
                          <span key={i} className="w-2.5 h-2.5 rounded-full border border-outline-variant/30" style={{ backgroundColor: c.hex }} title={c.name}></span>
                        ))}
                        {product.colors.length > 3 && <span className="text-[8px] leading-none self-center ml-0.5 text-on-surface-variant/50">...</span>}
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleSelectProduct(product); }}
                    className="w-full py-2.5 rounded-lg bg-surface-container hover:bg-primary hover:text-on-primary text-primary font-headline font-semibold text-sm transition-colors duration-300"
                  >
                    Xem chi tiết
                  </button>
                </div>
              </div>
            </article>
            ))}
          </div>
        ) : (
          <div className="w-full flex justify-center py-24 bg-surface-container-lowest rounded-xl border border-dashed border-outline-variant/30">
            <div className="text-center flex flex-col items-center">
              <Archive size={48} className="text-outline mb-4 opacity-50" />
              <h3 className="font-headline text-lg font-semibold text-on-surface mb-2">Chưa có sản phẩm</h3>
              <p className="font-body text-sm text-on-surface-variant max-w-sm">Hiện tại chưa có sản phẩm nào trong danh mục "{activeCategory}". Vui lòng chọn danh mục khác nhé.</p>
              <button onClick={() => { setActiveCategory(null); setCurrentPage(1); }} className="mt-6 px-6 py-2 bg-primary/10 text-primary hover:bg-primary/20 font-label font-bold rounded-lg transition-colors">Xem tất cả</button>
            </div>
          </div>
        )}

        <div className="mt-12 flex justify-center items-center gap-2 sm:gap-3">
          <button 
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3 sm:px-4 h-10 rounded-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container flex items-center gap-1 sm:gap-2 transition-colors ghost-border disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={18} />
            <span className="font-label font-medium text-sm hidden sm:inline">Trang trước</span>
          </button>
          
          {Array.from({ length: totalPages }).map((_, i) => {
            const pageNum = i + 1;
            return (
              <button 
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`w-10 h-10 rounded-lg font-label font-medium flex items-center justify-center transition-colors ${
                  currentPage === pageNum 
                    ? 'bg-primary text-on-primary shadow-sm' 
                    : 'bg-surface-container-low text-on-surface hover:bg-surface-container ghost-border hidden sm:flex'
                }`}
              >
                {pageNum}
              </button>
            )
          })}

          <button 
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-3 sm:px-4 h-10 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container flex items-center gap-1 sm:gap-2 transition-colors ghost-border disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="font-label font-medium text-sm hidden sm:inline">Trang sau</span>
            <ChevronRight size={18} />
          </button>
        </div>
        </>
        )}
      </main>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedProduct(null)}></div>
          <div className="bg-surface-container-lowest rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 ambient-shadow flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setSelectedProduct(null)} 
              className="absolute top-4 right-4 p-2 rounded-full bg-surface-container hover:bg-surface-container-high transition-colors text-on-surface z-20"
            >
              <X size={20} />
            </button>
            
            <div className="w-full md:w-1/2 p-0 bg-surface-container flex flex-col items-center justify-center min-h-[300px] md:min-h-[500px] relative overflow-hidden rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none">
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.name} 
                className="w-full h-full object-cover relative z-20 hover:scale-105 transition-transform duration-1000"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${selectedProduct.id + 100}/600/800`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-30 pointer-events-none"></div>
            </div>
            
            <div className="w-full md:w-1/2 p-8 flex flex-col">
              {selectedProduct.badge && (
                <span className="self-start px-3 py-1 mb-4 rounded-full bg-secondary-container text-on-secondary-container font-label text-xs font-bold uppercase tracking-wider">
                  {selectedProduct.badge}
                </span>
              )}
              
              <h2 className="font-headline font-bold text-2xl text-on-surface mb-2 leading-tight">
                {selectedProduct.name}
              </h2>
              
              <div className="flex items-end gap-3 mb-6">
                <span className="font-headline font-bold text-[#d70018] text-2xl leading-none">{selectedProduct.price}</span>
                {selectedProduct.oldPrice && (
                  <span className="font-label text-sm text-outline line-through leading-none mb-0.5">{selectedProduct.oldPrice}</span>
                )}
              </div>
              
              {/* Phiên bản / Dung lượng */}
              {selectedProduct.capacities && selectedProduct.capacities.length > 0 && (
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.capacities.map((variant: any, i: number) => (
                    <button 
                      key={i}
                      onClick={() => setSelectedVariantIdx(i)}
                      className={`flex-1 min-w-[30%] flex flex-col items-center justify-center py-1.5 px-1 rounded-lg border relative transition-all overflow-hidden ${
                        selectedVariantIdx === i 
                          ? 'border-[#d70018] bg-[#d70018]/5 text-[#d70018] z-10' 
                          : 'border-outline-variant text-on-surface hover:border-[#d70018] hover:text-[#d70018]'
                      }`}
                    >
                      <strong className="text-xs font-semibold mb-0.5">{variant.label}</strong>
                      <span className="text-[11px] leading-none">{variant.price}</span>
                      {selectedVariantIdx === i && (
                        <div className="absolute top-0 right-0 border-t-[20px] border-l-[20px] border-t-[#d70018] border-l-transparent">
                          <span className="absolute -top-[18px] -left-[10px] text-white text-[10px] font-bold leading-none">✓</span>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
              )}
              
              {/* Chọn màu sắc */}
              <div className="mb-6">
                <h3 className="font-headline font-semibold text-sm mb-3">
                  Màu sắc: <span className="font-bold text-[#d70018]">{selectedProduct.colors[selectedColorIdx]?.name}</span>
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {selectedProduct.colors.map((c: any, i: number) => (
                     <button 
                       key={i} 
                       onClick={() => setSelectedColorIdx(i)}
                       className={`flex items-center gap-2 p-2 rounded-lg border relative transition-all overflow-hidden ${
                         selectedColorIdx === i 
                           ? 'border-[#d70018] bg-[#d70018]/5 text-[#d70018] z-10' 
                           : 'border-outline-variant hover:border-[#d70018]'
                       }`}
                     >
                       <span className="w-6 h-6 rounded-full flex-shrink-0 shadow-inner border border-outline/20" style={{ backgroundColor: c.hex }}></span>
                       <div className="flex flex-col text-left">
                         <span className={`text-[11px] font-semibold leading-tight ${selectedColorIdx === i ? 'text-[#d70018]' : 'text-on-surface'} truncate w-full`}>{c.name}</span>
                         <span className="text-[10px] leading-tight text-on-surface-variant">{selectedProduct.price}</span>
                       </div>
                       {selectedColorIdx === i && (
                        <div className="absolute top-0 right-0 border-t-[18px] border-l-[18px] border-t-[#d70018] border-l-transparent">
                          <span className="absolute -top-[16px] -left-[9px] text-white text-[9px] font-bold leading-none">✓</span>
                        </div>
                       )}
                     </button>
                  ))}
                </div>
              </div>
              
              <div className="mb-8 p-4 bg-surface-container-low border border-outline-variant/30 rounded-xl">
                <ul className="space-y-2 font-body text-sm text-on-surface-variant">
                  <li className="flex gap-2 text-on-surface">✓ Cam kết hàng chính hãng 100%</li>
                  <li className="flex gap-2 text-on-surface">✓ Bảo hành quốc tế {selectedProduct.name.includes('Apple') || selectedProduct.name.includes('iPhone') ? '12 tháng' : '18 tháng'}</li>
                  <li className="flex gap-2 text-on-surface">✓ Đổi trả miễn phí trong 30 ngày nếu có lỗi</li>
                </ul>
              </div>
              
              <div className="mt-auto space-y-3">
                <div className="font-label text-sm text-on-surface-variant flex justify-between mb-2">
                  <span>Trạng thái: 
                    <strong className={selectedProduct.stock > 0 ? "text-green-600 ml-1" : "text-error ml-1"}>
                      {selectedProduct.stock > 0 ? `Còn hàng (${selectedProduct.stock})` : 'Hết hàng'}
                    </strong>
                  </span>
                </div>
                
                <div className="flex gap-3">
                  <button 
                    className="flex-1 py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-headline font-bold text-base transition-colors duration-300 shadow-md transform hover:-translate-y-0.5" 
                    onClick={() => { 
                      addToCart(
                        selectedProduct, 
                        selectedProduct.capacities?.[selectedVariantIdx] || selectedProduct.variants?.[selectedVariantIdx] || selectedProduct.variant, 
                        selectedProduct.colors[selectedColorIdx]
                      );
                      alert('Đã thêm ' + selectedProduct.name + ' vào giỏ hàng'); 
                      setSelectedProduct(null);
                      if(setView) setView('cart');
                    }}
                  >
                    Thêm vào giỏ hàng
                  </button>
                  {isAdmin && (
                    <button className="px-5 py-3.5 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-headline font-bold text-base transition-colors duration-300 shadow-sm flex items-center justify-center gap-2 border border-outline/10">
                      <Edit size={18} /> Cập nhật
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Article Detail Modal (Khuyến mãi / Tin công nghệ) */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="bg-surface-container-lowest max-w-3xl w-full rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="relative aspect-[21/9] md:aspect-[3/1] w-full shrink-0">
              <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-full object-cover" />
              <button 
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors backdrop-blur-md"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 md:p-8 overflow-y-auto">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-label text-sm text-[#d70018] bg-[#d70018]/10 px-3 py-1 rounded-full font-bold">{selectedArticle.date}</span>
                {selectedArticle.author && (
                  <span className="font-label text-sm text-on-surface-variant font-medium">Bởi: {selectedArticle.author}</span>
                )}
              </div>
              <h1 className="font-headline text-2xl md:text-3xl font-bold text-on-surface mb-6 leading-tight">
                {selectedArticle.title}
              </h1>
              <div className="prose prose-sm md:prose-base max-w-none prose-slate">
                <p className="text-on-surface-variant leading-relaxed text-lg">
                  {selectedArticle.content}
                </p>
                {/* Simulated extra content for the modal to feel like a full article */}
                <p className="text-on-surface-variant leading-relaxed mt-4">
                  Cảm ơn bạn đã luôn quan tâm và theo dõi các tin tức cập nhật từ hệ thống của chúng tôi. 
                  Chúng tôi luôn nỗ lực hết mình để mang đến cho người dùng những trải nghiệm dịch vụ và sản phẩm công nghệ tuyệt vời nhất.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-outline-variant/30 flex justify-end">
                <button 
                  onClick={() => setSelectedArticle(null)}
                  className="bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label font-bold px-6 py-2.5 rounded-lg transition-colors"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
