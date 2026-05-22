const fs = require('fs');

let fileContent = fs.readFileSync('src/pages/CatalogPage.tsx', 'utf-8');

const updatedProducts = `const PRODUCTS = [
            // ĐIỆN THOẠI
            {
              id: 1,
              name: 'iPhone 15 Pro Max',
              price: '29.590.000đ',
              oldPrice: '34.990.000đ',
              variant: 'Titan Tự Nhiên',
              stock: 42,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNF46b9S6aafXtPVGWDSo2Gs10tthT44FcxY0p068jjLdYL2UNKSo6pprFf5jfif1Ql3IGdE6rwovio4bim04AfMTMvMo8CqKsFGXX9oLM-ivOPV1MNM173JUiGVs1mgBIauBfZ2C9KX4cIomY-GRL9oRBP-I0rw_99cmQbzW37pYNZGkNznkqxei8I4QDlgrXoLVVXDnA7WcxFsEtMhopv76MjyK9c0OoJ-4I1tf9prrYL30AOxgKLZQMkvKfdCNH4WVtUNi-bNU',
              badge: 'Bán chạy',
              category: 'Điện thoại',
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
              category: 'Điện thoại',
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
              category: 'Điện thoại',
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
              category: 'Điện thoại',
              colors: ['#1A1A1A', '#FFFFFF'],
              capacities: [
                { label: '256GB', price: '19.990.000đ' },
                { label: '512GB', price: '21.490.000đ' }
              ]
            },
            
            // MÁY TÍNH BẢNG
            {
              id: 21,
              name: 'iPad Pro M4 11 inch Wifi | Chính hãng',
              price: '28.990.000đ',
              oldPrice: '29.990.000đ',
              variant: 'Đen Không Gian',
              stock: 15,
              image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80',
              badge: 'Siêu phẩm',
              category: 'Máy tính bảng',
              colors: ['#2e2e2e', '#e3e4e5'],
              capacities: [
                { label: '256GB', price: '28.990.000đ' },
                { label: '512GB', price: '34.490.000đ' }
              ]
            },
            {
              id: 22,
              name: 'Samsung Galaxy Tab S9 Wifi',
              price: '19.990.000đ',
              oldPrice: '22.990.000đ',
              variant: 'Xám',
              stock: 30,
              image: 'https://images.unsplash.com/photo-1589739900266-43b2843f4c12?w=400&q=80',
              badge: 'Kèm bút S-Pen',
              category: 'Máy tính bảng',
              colors: ['#5c5c5c', '#fafafa'],
              capacities: [
                { label: '128GB', price: '19.990.000đ' },
                { label: '256GB', price: '21.490.000đ' }
              ]
            },
            {
              id: 23,
              name: 'Xiaomi Pad 6 8GB 256GB',
              price: '9.490.000đ',
              oldPrice: '10.490.000đ',
              variant: 'Xanh dương',
              stock: 45,
              image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=400&q=80',
              badge: 'Mới',
              category: 'Máy tính bảng',
              colors: ['#4b6f84', '#1f2024'],
              capacities: [
                { label: '256GB', price: '9.490.000đ' }
              ]
            },
            {
              id: 24,
              name: 'iPad Air 6 M2 11 inch Wifi',
              price: '16.990.000đ',
              oldPrice: '17.990.000đ',
              variant: 'Xanh dương nhạt',
              stock: 28,
              image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=80',
              badge: 'Trợ giá',
              category: 'Máy tính bảng',
              colors: ['#cdd7e4', '#e6e3e5', '#39383b'],
              capacities: [
                { label: '128GB', price: '16.990.000đ' },
                { label: '256GB', price: '19.490.000đ' }
              ]
            },

            // SẠC DỰ PHÒNG
            {
              id: 5,
              name: 'Pin sạc dự phòng Anker Prime 200W',
              price: '2.490.000đ',
              oldPrice: '2.990.000đ',
              variant: 'Màu Đen',
              stock: 12,
              image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80',
              badge: 'Hot',
              category: 'Sạc dự phòng',
              colors: ['#1A1A1A'],
              capacities: [
                { label: '20000mAh', price: '2.490.000đ' },
                { label: '27650mAh', price: '3.590.000đ' }
              ]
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
              category: 'Sạc dự phòng',
              colors: ['#E0E2E1', '#7D7E80'],
              capacities: [
                { label: '10000mAh', price: '790.000đ' },
                { label: '20000mAh', price: '1.290.000đ' }
              ]
            },

            // CÁP SẠC, CỦ SẠC
            {
              id: 6,
              name: 'Củ sạc nhanh Apple 20W Type-C PD',
              price: '550.000đ',
              oldPrice: '690.000đ',
              variant: 'Màu Trắng',
              stock: 105,
              image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&q=80',
              badge: 'Bán chạy',
              category: 'Cáp sạc, Củ sạc',
              colors: ['#FFFFFF']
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
              category: 'Cáp sạc, Củ sạc',
              colors: ['#1A1A1A', '#3C3C9D', '#F9D2D4'],
              capacities: [
                { label: '1.2m', price: '150.000đ' },
                { label: '2m', price: '190.000đ' }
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
              category: 'Cáp sạc, Củ sạc',
              colors: ['#FFFFFF']
            },

            // ỐP LƯNG, BAO DA
            {
              id: 31,
              name: 'Ốp lưng iPhone 15 Pro Max Clear Case',
              price: '1.450.000đ',
              oldPrice: '1.590.000đ',
              variant: 'Trong suốt',
              stock: 60,
              image: 'https://images.unsplash.com/photo-1601593346740-925612772716?w=400&q=80',
              badge: 'Chính hãng',
              category: 'Ốp lưng, Bao da',
              colors: ['#ffffff']
            },
            {
              id: 32,
              name: 'Ốp lưng UAG Monarch cho Galaxy S24 Ultra',
              price: '1.250.000đ',
              oldPrice: '1.450.000đ',
              variant: 'Kevlar Đen',
              stock: 25,
              image: 'https://images.unsplash.com/photo-1541814122-8610ebec7d6a?w=400&q=80',
              badge: 'Bền bỉ',
              category: 'Ốp lưng, Bao da',
              colors: ['#1A1A1A', '#800000']
            },

            // ÂM THANH, TAI NGHE
            {
              id: 41,
              name: 'Tai nghe Bluetooth AirPods Pro 2 2023',
              price: '5.990.000đ',
              oldPrice: '6.490.000đ',
              variant: 'Màu Trắng',
              stock: 80,
              image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&q=80',
              badge: 'Type-C',
              category: 'Âm thanh, Tai nghe',
              colors: ['#ffffff']
            },
            {
              id: 42,
              name: 'Loa Bluetooth Marshall Willen',
              price: '2.590.000đ',
              oldPrice: '2.990.000đ',
              variant: 'Đen Vàng',
              stock: 45,
              image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&q=80',
              badge: 'Cực chất',
              category: 'Âm thanh, Tai nghe',
              colors: ['#1A1A1A', '#f3e5ab']
            }
          ];`;
          
fileContent = fileContent.replace(/const PRODUCTS = \[[\\s\\S]*?\];/m, updatedProducts);

fs.writeFileSync('src/pages/CatalogPage.tsx', fileContent, 'utf-8');
console.log('Robust products with comprehensive categories added.');
