const fs = require('fs');

let fileContent = fs.readFileSync('src/pages/CatalogPage.tsx', 'utf-8');

const productsReplacement = `const PRODUCTS = [
            {
              id: 1,
              name: 'iPhone 15 Pro Max',
              price: '29.590.000đ',
              oldPrice: '34.990.000đ',
              variant: 'Titan Tự Nhiên',
              stock: 42,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNF46b9S6aafXtPVGWDSo2Gs10tthT44FcxY0p068jjLdYL2UNKSo6pprFf5jfif1Ql3IGdE6rwovio4bim04AfMTMvMo8CqKsFGXX9oLM-ivOPV1MNM173JUiGVs1mgBIauBfZ2C9KX4cIomY-GRL9oRBP-I0rw_99cmQbzW37pYNZGkNznkqxei8I4QDlgrXoLVVXDnA7WcxFsEtMhopv76MjyK9c0OoJ-4I1tf9prrYL30AOxgKLZQMkvKfdCNH4WVtUNi-bNU',
              badge: 'Bán chạy',
              colors: ['#B2ABA4', '#4B4845', '#E5E6E1'],
              capacities: [
                { label: '256GB', price: '29.590.000đ' },
                { label: '512GB', price: '34.590.000đ' },
                { label: '1TB', price: '39.590.000đ' }
              ]
            },
            {
              id: 2,
              name: 'Samsung Galaxy S24 Ultra',
              price: '31.990.000đ',
              oldPrice: '33.990.000đ',
              variant: 'Xám Titan',
              stock: 15,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvNOl8giPu1FTWN3DdPp6hq5DejP2lnloHFBwWwRlf_XESALingmgehiHsyzbCjKSz7OHgcy-w_J2gjAw3PbWkJX8ShlfdE1qO8GwqZF4M340ZyzSAhmebTEN3PzNLY7xnMnVj0uff69Ooi2FAkGcRgtcrHFiXEi85GeqVsQnz9iItLbNWgstteRF6EUeV-y-5vGHSN7XBSk8z5-_Kv4SEwbQON9tTEw9ggEm2jdV0fBtOQEh7QOBdAbqeNPEaliGpGgyqOzOyY08',
              badge: 'Giảm 6%',
              colors: ['#5D5C61', '#1A1A1A', '#CFC6B8'],
              capacities: [
                { label: '256GB', price: '31.990.000đ' },
                { label: '512GB', price: '36.490.000đ' },
                { label: '1TB', price: '42.990.000đ' }
              ]
            },
            {
              id: 3,
              name: 'iPhone 13 | Chính hãng VN/A',
              price: '13.990.000đ',
              oldPrice: '18.990.000đ',
              variant: 'Màu Hồng',
              stock: 80,
              image: 'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=400&q=80',
              badge: 'Giảm 26%',
              colors: ['#F9D2D4', '#1F2024', '#FFFFFF'],
              capacities: [
                { label: '128GB', price: '13.990.000đ' },
                { label: '256GB', price: '15.990.000đ' },
                { label: '512GB', price: '17.990.000đ' }
              ]
            },
            {
              id: 4,
              name: 'Xiaomi 14 5G',
              price: '19.990.000đ',
              oldPrice: '22.990.000đ',
              variant: 'Đen Trắng',
              stock: 24,
              image: 'https://images.unsplash.com/photo-1598327105666-5b89351cb315?w=400&q=80',
              badge: 'Mới',
              colors: ['#1A1A1A', '#FFFFFF'],
              capacities: [
                { label: '256GB', price: '19.990.000đ' },
                { label: '512GB', price: '21.490.000đ' }
              ]
            },
            {
              id: 5,
              name: 'Pin sạc dự phòng Anker Prime 200W',
              price: '2.490.000đ',
              oldPrice: '2.990.000đ',
              variant: 'Màu Đen',
              stock: 12,
              image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80',
              badge: 'Hot',
              colors: ['#1A1A1A'],
              capacities: [
                { label: '12000mAh', price: '1.890.000đ' },
                { label: '20000mAh', price: '2.490.000đ' },
                { label: '27650mAh', price: '3.590.000đ' }
              ]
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
              name: 'Pin sạc dự phòng Samsung 25W Type C',
              price: '790.000đ',
              oldPrice: '990.000đ',
              variant: 'Màu Be',
              stock: 35,
              image: 'https://images.unsplash.com/photo-1628178103328-3e47602fa4d5?w=400&q=80',
              badge: 'Giảm 20%',
              colors: ['#E0E2E1', '#7D7E80'],
              capacities: [
                { label: '10000mAh', price: '790.000đ' },
                { label: '20000mAh', price: '1.290.000đ' }
              ]
            },
            {
              id: 8,
              name: 'Cáp sạc Baseus Crystal Shine Type-C to Lightning',
              price: '150.000đ',
              oldPrice: '250.000đ',
              variant: 'Dây dù',
              stock: 120,
              image: 'https://images.unsplash.com/photo-1506041695663-8eceeb2be58f?w=400&q=80',
              badge: 'Giảm 40%',
              colors: ['#1A1A1A', '#3C3C9D', '#F9D2D4'],
              capacities: [
                { label: '1.2m', price: '150.000đ' },
                { label: '2m', price: '190.000đ' }
              ]
            },
            {
              id: 9,
              name: 'Điện thoại OPPO Reno11 5G',
              price: '10.990.000đ',
              oldPrice: '11.990.000đ',
              variant: 'Xanh sương mai',
              stock: 45,
              image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&q=80',
              badge: null,
              colors: ['#B8D4CD', '#1A1A1A'],
              capacities: [
                { label: '256GB', price: '10.990.000đ' },
                { label: '512GB', price: '12.490.000đ' }
              ]
            },
            {
              id: 10,
              name: 'Samsung Galaxy Z Fold5',
              price: '40.990.000đ',
              oldPrice: '44.990.000đ',
              variant: 'Xanh Icy Blue',
              stock: 8,
              image: 'https://images.unsplash.com/photo-1598327105666-5b89351cb315?w=400&q=80',
              badge: 'Cao cấp',
              colors: ['#8EA4C8', '#1A1A1A'],
              capacities: [
                { label: '256GB', price: '36.990.000đ' },
                { label: '512GB', price: '40.990.000đ' },
                { label: '1TB', price: '45.490.000đ' }
              ]
            },
            {
              id: 11,
              name: 'Củ sạc Anker Nano 3 30W',
              price: '350.000đ',
              oldPrice: '450.000đ',
              variant: 'Màu Trắng',
              stock: 200,
              image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&q=80',
              badge: 'Mới',
              colors: ['#FFFFFF']
            },
            {
              id: 12,
              name: 'Cáp sạc Samsung Type-C to Type-C',
              price: '250.000đ',
              oldPrice: '350.000đ',
              variant: 'Màu Đen',
              stock: 50,
              image: 'https://images.unsplash.com/photo-1506041695663-8eceeb2be58f?w=400&q=80',
              badge: null,
              colors: ['#1A1A1A', '#FFFFFF'],
              capacities: [
                { label: '1m', price: '190.000đ' },
                { label: '1.8m', price: '250.000đ' }
              ]
            }
          ];`;

// Replace array
fileContent = fileContent.replace(/const PRODUCTS = \[[\\s\\S]*?\];/m, productsReplacement);

// Replace the modal sections
const modalVariantReplacement = \`{selectedProduct.capacities && selectedProduct.capacities.length > 0 && (
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.capacities.map((variant: any, i: number) => (
                    <button 
                      key={i}
                      onClick={() => setSelectedVariantIdx(i)}
                      className={\\\`flex-1 min-w-[30%] flex flex-col items-center justify-center py-1.5 px-1 rounded-lg border relative transition-all overflow-hidden \\\${
                        selectedVariantIdx === i 
                          ? 'border-[#d70018] bg-[#d70018]/5 text-[#d70018] z-10' 
                          : 'border-outline-variant text-on-surface hover:border-[#d70018] hover:text-[#d70018]'
                      }\\\`}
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
              )}\`;

const oldModalVariantCode = /<div className="mb-6">\\s*<div className="flex gap-2">\\s*\\{\\[\\s*\\{ label: 'Tiêu chuẩn',[\\s\\S]*?\\}\\s*\\)\\}\\s*<\\/div>\\s*<\\/div>/;
fileContent = fileContent.replace(oldModalVariantCode, modalVariantReplacement);

fs.writeFileSync('src/pages/CatalogPage.tsx', fileContent, 'utf-8');
console.log('Update complete.');
