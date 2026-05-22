const fs = require('fs');
const content = fs.readFileSync('src/pages/CatalogPage.tsx', 'utf-8');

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
              name: 'MacBook Air M3 13 inch 8GB 256GB',
              price: '27.990.000đ',
              oldPrice: '29.990.000đ',
              variant: 'Màu Bạc (Silver)',
              stock: 12,
              image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80',
              badge: null,
              colors: ['#E0E2E1', '#7D7E80']
            },
            {
              id: 6,
              name: 'iPad Pro 11 inch (M4) Wifi 256GB',
              price: '28.490.000đ',
              oldPrice: '29.990.000đ',
              variant: 'Xám Không Gian',
              stock: 5,
              image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80',
              badge: 'Hot',
              colors: ['#7D7E80', '#E0E2E1']
            },
            {
              id: 7,
              name: 'Apple Watch Series 9 41mm',
              price: '9.490.000đ',
              oldPrice: '10.490.000đ',
              variant: 'Viền nhôm',
              stock: 35,
              image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&q=80',
              badge: 'Giảm 9%',
              colors: ['#F9D2D4', '#1F2024', '#C92B38']
            },
            {
              id: 8,
              name: 'Tai nghe Bluetooth Apple AirPods Pro 2',
              price: '5.890.000đ',
              oldPrice: '6.490.000đ',
              variant: 'Lightning/Type-C',
              stock: 120,
              image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&q=80',
              badge: 'Bán chạy',
              colors: ['#FFFFFF']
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

const arrayStartRegex = /\[\s*{\s*id: 1,\s*name: 'iPhone 15 Pro',[\s\S]*?colors:\s*\['#FFFFFF'\]\s*}\s*\]/;
if (arrayStartRegex.test(content)) {
  const newContent = content.replace(arrayStartRegex, newData);
  fs.writeFileSync('src/pages/CatalogPage.tsx', newContent, 'utf-8');
  console.log('Successfully updated product array in CatalogPage.tsx');
} else {
  console.log('Failed to find array pattern in CatalogPage.tsx');
}
