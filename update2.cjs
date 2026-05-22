const fs = require('fs');
let content = fs.readFileSync('src/pages/CatalogPage.tsx', 'utf-8');

// Update sidebar categories
const sidebarRegex = /<div className="space-y-6">[\s\S]*?<\/aside>/;
const newSidebar = `<div className="space-y-6">
          <div>
            <h4 className="font-headline font-semibold text-on-surface-variant text-sm mb-3">Danh mục</h4>
            <div className="space-y-2">
              {['Điện thoại', 'Sạc dự phòng', 'Cáp sạc', 'Củ sạc', 'Ốp lưng'].map((category, idx) => (
                <label key={category} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked={idx === 0 || idx === 1} className="rounded text-primary focus:ring-primary bg-surface-container border-outline-variant w-4 h-4 cursor-pointer" />
                  <span className="font-label text-sm text-on-surface group-hover:text-primary transition-colors">{category}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-headline font-semibold text-on-surface-variant text-sm mb-3">Thương hiệu</h4>
            <div className="space-y-2">
              {['Apple', 'Samsung', 'Xiaomi', 'Anker', 'Baseus'].map((brand, idx) => (
                <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked={idx === 0} className="rounded text-primary focus:ring-primary bg-surface-container border-outline-variant w-4 h-4 cursor-pointer" />
                  <span className="font-label text-sm text-on-surface group-hover:text-primary transition-colors">{brand}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-headline font-semibold text-on-surface-variant text-sm mb-3">Khoảng giá</h4>
            <div className="px-2">
              <input className="w-full h-1 bg-surface-container-high rounded-full appearance-none cursor-pointer accent-primary" max="2000" min="0" type="range" defaultValue="800" />
              <div className="flex justify-between text-xs font-label text-on-surface-variant mt-2">
                <span>0đ</span><span>50tr+</span>
              </div>
            </div>
          </div>
        </div>
      </aside>`;
content = content.replace(sidebarRegex, newSidebar);

// Update product list
const arrayStartRegex = /\[\s*{\s*id: 1,\s*name: 'iPhone 15 Pro Max 256GB',[\s\S]*?colors:\s*\['#B8D4CD', '#1A1A1A'\]\s*}\s*\]/;
const newData = `[
            {
              id: 1,
              name: 'iPhone 15 Pro Max 256GB',
              price: '29.590.000đ',
              oldPrice: '34.990.000đ',
              variant: 'Titan Tự Nhiên',
              stock: 42,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNF46b9S6aafXtPVGWDSo2Gs10tthT44FcxY0p068jjLdYL2UNKSo6pprFf5jfif1Ql3IGdE6rwovio4bim04AfMTMvMo8CqKsFGXX9oLM-ivOPV1MNM173JUiGVs1mgBIauBfZ2C9KX4cIomY-GRL9oRBP-I0rw_99cmQbzW37pYNZGkNznkqxei8I4QDlgrXoLVVXDnA7WcxFsEtMhopv76MjyK9c0OoJ-4I1tf9prrYL30AOxgKLZQMkvKfdCNH4WVtUNi-bNU',
              badge: 'Bán chạy',
              colors: ['#B2ABA4', '#4B4845', '#E5E6E1']
            },
            {
              id: 2,
              name: 'Samsung Galaxy S24 Ultra 256GB',
              price: '31.990.000đ',
              oldPrice: '33.990.000đ',
              variant: 'Xám Titan',
              stock: 15,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvNOl8giPu1FTWN3DdPp6hq5DejP2lnloHFBwWwRlf_XESALingmgehiHsyzbCjKSz7OHgcy-w_J2gjAw3PbWkJX8ShlfdE1qO8GwqZF4M340ZyzSAhmebTEN3PzNLY7xnMnVj0uff69Ooi2FAkGcRgtcrHFiXEi85GeqVsQnz9iItLbNWgstteRF6EUeV-y-5vGHSN7XBSk8z5-_Kv4SEwbQON9tTEw9ggEm2jdV0fBtOQEh7QOBdAbqeNPEaliGpGgyqOzOyY08',
              badge: 'Giảm 6%',
              colors: ['#5D5C61', '#1A1A1A', '#CFC6B8']
            },
            {
              id: 3,
              name: 'iPhone 13 128GB | Chính hãng VN/A',
              price: '13.990.000đ',
              oldPrice: '18.990.000đ',
              variant: 'Màu Hồng',
              stock: 80,
              image: 'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=400&q=80',
              badge: 'Giảm 26%',
              colors: ['#F9D2D4', '#1F2024', '#FFFFFF']
            },
            {
              id: 4,
              name: 'Xiaomi 14 5G 12GB 256GB',
              price: '19.990.000đ',
              oldPrice: '22.990.000đ',
              variant: 'Đen Trắng',
              stock: 24,
              image: 'https://images.unsplash.com/photo-1598327105666-5b89351cb315?w=400&q=80',
              badge: 'Mới',
              colors: ['#1A1A1A', '#FFFFFF']
            },
            {
              id: 5,
              name: 'Pin sạc dự phòng Anker Prime 20000mAh 200W',
              price: '2.490.000đ',
              oldPrice: '2.990.000đ',
              variant: 'Màu Đen',
              stock: 12,
              image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80',
              badge: 'Hot',
              colors: ['#1A1A1A']
            },
            {
              id: 6,
              name: 'Củ sạc nhanh Apple 20W Type-C PD',
              price: '550.000đ',
              oldPrice: '690.000đ',
              variant: 'Màu Trắng',
              stock: 105,
              image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&q=80',
              badge: 'Bán chạy',
              colors: ['#FFFFFF']
            },
            {
              id: 7,
              name: 'Pin sạc dự phòng Samsung 10000mAh 25W Type C',
              price: '790.000đ',
              oldPrice: '990.000đ',
              variant: 'Màu Be',
              stock: 35,
              image: 'https://images.unsplash.com/photo-1628178103328-3e47602fa4d5?w=400&q=80',
              badge: 'Giảm 20%',
              colors: ['#E0E2E1', '#7D7E80']
            },
            {
              id: 8,
              name: 'Cáp sạc Baseus Crystal Shine Type-C to Lightning',
              price: '150.000đ',
              oldPrice: '250.000đ',
              variant: 'Dây dù 1.2m',
              stock: 120,
              image: 'https://images.unsplash.com/photo-1506041695663-8eceeb2be58f?w=400&q=80',
              badge: 'Giảm 40%',
              colors: ['#1A1A1A', '#3C3C9D', '#F9D2D4']
            },
            {
              id: 9,
              name: 'Điện thoại OPPO Reno11 5G 8GB 256GB',
              price: '10.990.000đ',
              oldPrice: '11.990.000đ',
              variant: 'Xanh sương mai',
              stock: 45,
              image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&q=80',
              badge: null,
              colors: ['#B8D4CD', '#1A1A1A']
            }
          ]`;
content = content.replace(arrayStartRegex, newData);

// Update pagination
const paginationRegex = /<div className="mt-12 flex justify-center items-center gap-2">[\s\S]*?<\/div>/;
const newPagination = `<div className="mt-12 flex justify-center items-center gap-2 sm:gap-3">
          <button className="px-3 sm:px-4 h-10 rounded-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container flex items-center gap-1 sm:gap-2 transition-colors ghost-border opacity-50 cursor-not-allowed">
            <ChevronLeft size={18} />
            <span className="font-label font-medium text-sm hidden sm:inline">Trang trước</span>
          </button>
          <button className="w-10 h-10 rounded-lg bg-primary text-on-primary font-label font-medium flex items-center justify-center transition-colors shadow-sm">1</button>
          <button className="w-10 h-10 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container font-label font-medium flex items-center justify-center transition-colors ghost-border hidden sm:flex">2</button>
          <button className="w-10 h-10 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container font-label font-medium flex items-center justify-center transition-colors ghost-border hidden sm:flex">3</button>
          <span className="text-on-surface-variant px-1 sm:px-2 hidden sm:inline">...</span>
          <button className="w-10 h-10 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container font-label font-medium flex items-center justify-center transition-colors ghost-border hidden sm:flex">10</button>
          <button className="px-3 sm:px-4 h-10 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container flex items-center gap-1 sm:gap-2 transition-colors ghost-border">
            <span className="font-label font-medium text-sm hidden sm:inline">Trang sau</span>
            <ChevronRight size={18} />
          </button>
        </div>`;
content = content.replace(paginationRegex, newPagination);


fs.writeFileSync('src/pages/CatalogPage.tsx', content, 'utf-8');
console.log('Update complete.');
