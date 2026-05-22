import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductCapacity {
  label: string;
  price: string;
}

export interface Product {
  id: number;
  name: string;
  price: string;
  oldPrice?: string;
  variant: string;
  stock: number;
  image: string;
  badge?: string;
  category: string;
  colors: ProductColor[];
  capacities?: ProductCapacity[];
}

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const INITIAL_PRODUCTS: Product[] = [
  // ĐIỆN THOẠI
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    price: '29.590.000đ',
    oldPrice: '34.990.000đ',
    variant: 'Titan Tự Nhiên',
    stock: 42,
    image: 'https://images.unsplash.com/photo-1695048133142-1e20411ce13e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Bán chạy',
    category: 'Điện thoại',
    colors: [
      { name: 'Titan Tự Nhiên', hex: '#B2ABA4' },
      { name: 'Titan Đen', hex: '#4B4845' },
      { name: 'Titan Trắng', hex: '#E5E6E1' },
      { name: 'Titan Xanh', hex: '#2F3C4B' }
    ],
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
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Giảm 6%',
    category: 'Điện thoại',
    colors: [
      { name: 'Xám Titan', hex: '#5D5C61' },
      { name: 'Đen Titan', hex: '#1A1A1A' },
      { name: 'Vàng Titan', hex: '#CFC6B8' },
      { name: 'Tím Titan', hex: '#483452' }
    ],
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
    image: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Giảm 26%',
    category: 'Điện thoại',
    colors: [
      { name: 'Hồng', hex: '#F9D2D4' },
      { name: 'Đen', hex: '#1F2024' },
      { name: 'Trắng', hex: '#FFFFFF' },
      { name: 'Xanh Lá', hex: '#374B39' },
      { name: 'Đỏ', hex: '#BF0010' }
    ],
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
    image: 'https://images.unsplash.com/photo-1678911820864-e4c6696eb583?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'Mới',
    category: 'Điện thoại',
    colors: [
      { name: 'Đen Tuyệt Đối', hex: '#1A1A1A' },
      { name: 'Trắng Ngọc', hex: '#EFEFEF' },
      { name: 'Xanh Phỉ Thúy', hex: '#AFDFCC' }
    ],
    capacities: [
      { label: '256GB', price: '19.990.000đ' },
      { label: '512GB', price: '21.490.000đ' }
    ]
  },
  {
    id: 21,
    name: 'iPad Pro M4 11 inch Wifi',
    price: '28.990.000đ',
    oldPrice: '29.990.000đ',
    variant: 'Đen Không Gian',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80',
    badge: 'Siêu phẩm',
    category: 'Máy tính bảng',
    colors: [
      { name: 'Đen Không Gian', hex: '#2e2e2e' },
      { name: 'Bạc', hex: '#e3e4e5' }
    ],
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
    colors: [
      { name: 'Xám Than', hex: '#5c5c5c' },
      { name: 'Bạc Tinh Vân', hex: '#fafafa' }
    ],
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
    colors: [
      { name: 'Xanh Dương', hex: '#4b6f84' },
      { name: 'Xám Kim Loại', hex: '#6b6e76' },
      { name: 'Vàng Gold', hex: '#e4d3b6' }
    ],
    capacities: [
      { label: '256GB', price: '9.490.000đ' }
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
    category: 'Sạc dự phòng',
    colors: [
      { name: 'Đen Nhám', hex: '#1A1A1A' },
      { name: 'Bạc Titanium', hex: '#C0C0C0' }
    ],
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
    colors: [
      { name: 'Be Nhạt', hex: '#E0E2E1' },
      { name: 'Xám Không Gian', hex: '#7D7E80' }
    ],
    capacities: [
      { label: '10000mAh', price: '790.000đ' },
      { label: '20000mAh', price: '1.290.000đ' }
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
    category: 'Cáp sạc, Củ sạc',
    colors: [
      { name: 'Trắng Sứ', hex: '#FFFFFF' }
    ]
  },
  {
    id: 8,
    name: 'Cáp sạc Baseus Crystal Shine',
    price: '150.000đ',
    oldPrice: '250.000đ',
    variant: 'Dây dù 1.2m',
    stock: 120,
    image: 'https://images.unsplash.com/photo-1506041695663-8eceeb2be58f?w=400&q=80',
    badge: 'Giảm 40%',
    category: 'Cáp sạc, Củ sạc',
    colors: [
      { name: 'Đen Tuyền', hex: '#1A1A1A' },
      { name: 'Xanh Navy', hex: '#3C3C9D' },
      { name: 'Hồng Pastel', hex: '#F9D2D4' }
    ],
    capacities: [
      { label: '1.2m', price: '150.000đ' },
      { label: '2m', price: '190.000đ' }
    ]
  },
  {
    id: 31,
    name: 'Ốp lưng iPhone 15 Pro Max',
    price: '1.450.000đ',
    oldPrice: '1.590.000đ',
    variant: 'Trong suốt',
    stock: 60,
    image: 'https://images.unsplash.com/photo-1601593346740-925612772716?w=400&q=80',
    badge: 'Chính hãng',
    category: 'Ốp lưng, Bao da',
    colors: [
      { name: 'Trong Suốt', hex: '#f0f0f0' },
      { name: 'Đen Mờ', hex: '#2c2c2c' },
      { name: 'Xanh Denim', hex: '#1a2233' }
    ]
  },
  {
    id: 41,
    name: 'Tai nghe Bluetooth AirPods Pro 2',
    price: '5.990.000đ',
    oldPrice: '6.490.000đ',
    variant: 'Màu Trắng',
    stock: 80,
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&q=80',
    badge: 'Type-C',
    category: 'Âm thanh, Tai nghe',
    colors: [
      { name: 'Trắng', hex: '#ffffff' }
    ]
  },
  {
    id: 51,
    name: 'iPhone 14 Pro Max 256GB Cũ Đẹp',
    price: '18.990.000đ',
    oldPrice: '20.990.000đ',
    variant: 'Tím Deep Purple',
    stock: 5,
    image: 'https://images.unsplash.com/photo-1695048133142-1e20411ce13e?w=400&q=80',
    badge: '99%',
    category: 'Hàng cũ',
    colors: [
      { name: 'Tím', hex: '#584C61' },
      { name: 'Đen', hex: '#1C1C1E' }
    ]
  },
  {
    id: 52,
    name: 'Samsung Galaxy Z Fold4 Cũ Đẹp',
    price: '16.590.000đ',
    oldPrice: '19.990.000đ',
    variant: 'Xám Phantom',
    stock: 2,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&q=80',
    badge: '98%',
    category: 'Hàng cũ',
    colors: [
      { name: 'Xám Phantom', hex: '#6b6e6d' }
    ]
  }
];

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase.from('products').select('*').order('id');
        if (error) {
          console.error("Error fetching products:", error);
          // Fallback to initial products if supabase fails (e.g., config error)
          setProducts(INITIAL_PRODUCTS);
        } else if (data && data.length > 0) {
          setProducts(data);
        } else {
          // Empty DB, insert initial
          console.log("Empty DB, inserting initial products...");
          const { error: insertError } = await supabase.from('products').insert(INITIAL_PRODUCTS);
          if (insertError) {
            console.error("Error inserting initial products:", insertError);
          }
          setProducts(INITIAL_PRODUCTS);
        }
      } catch (err) {
        setProducts(INITIAL_PRODUCTS);
      } finally {
        setIsInitializing(false);
      }
    };
    fetchProducts();
  }, []);

  const addProduct = async (product: Omit<Product, 'id'>) => {
    // Add to supabase first
    const { data, error } = await supabase.from('products').insert(product).select().single();
    if (!error && data) {
      setProducts(prev => [data, ...prev]);
    } else {
      console.error("Failed to add product:", error);
      // Fallback
      const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
      setProducts(prev => [{ ...product, id: newId }, ...prev]);
    }
  };

  const updateProduct = async (id: number, productUpdate: Partial<Product>) => {
    const { error } = await supabase.from('products').update(productUpdate).eq('id', id);
    if (!error) {
      setProducts(prev => prev.map(p => p.id === id ? { ...p, ...productUpdate } : p));
    } else {
      console.error("Failed to update product:", error);
    }
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProduct() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProduct must be used within a ProductProvider');
  }
  return context;
}

