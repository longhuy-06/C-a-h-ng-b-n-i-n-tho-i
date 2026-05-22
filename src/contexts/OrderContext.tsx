import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem } from './CartContext';
import { supabase } from '../lib/supabase';

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Chờ xử lý' | 'Đang giao' | 'Hoàn thành' | 'Đã hủy';
  items: CartItem[];
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
}

interface OrderContextProps {
  orders: Order[];
  addOrder: (orderData: Omit<Order, 'id' | 'date'>) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
}

const OrderContext = createContext<OrderContextProps | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data: ordersData, error: ordersError } = await supabase
          .from('orders')
          .select(`*, items:order_items(*, product:products(*))`)
          .order('created_at', { ascending: false });

        if (ordersError) {
          console.error("Failed to fetch orders from supabase", ordersError);
          // Fallback to local storage
          loadLocalOrders();
        } else if (ordersData) {
          // Format the data
          const formattedOrders = ordersData.map((order: any) => ({
             id: order.id,
             date: order.date,
             total: order.total,
             status: order.status,
             customerInfo: order.customerInfo || { name: '', email: '', phone: '', address: '' },
             items: (order.items || []).map((item: any) => ({
                 product: item.product || { id: item.product_id }, // Ensure full product is assigned
                 variant: item.variant,
                 color: item.color,
                 quantity: item.quantity
             }))
          })) as Order[];
          setOrders(formattedOrders);
        }
      } catch (e) {
        console.error(e);
        loadLocalOrders();
      } finally {
        setIsInitialized(true);
      }
    };
    
    fetchOrders();
  }, []);

  const loadLocalOrders = () => {
    const storedOrders = localStorage.getItem('orders');
    if (storedOrders) {
      try {
        setOrders(JSON.parse(storedOrders));
      } catch (e) {
        console.error("Failed to parse orders from localStorage");
      }
    } else {
      setOrders([
        {
          id: 'ORD-2023-894',
          date: '24 Th10, 2023',
          total: 31950000,
          status: 'Hoàn thành',
          items: [],
          customerInfo: { name: 'Nguyen Van A', email: 'nguyenvana@example.com', phone: '0901234567', address: 'HCM' }
        }
      ]);
    }
  };

  const addOrder = async (orderData: Omit<Order, 'id' | 'date'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `ORD-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      date: new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date()),
    };
    
    // Add to state immediately for optimistic UI
    setOrders(prev => {
      const updated = [newOrder, ...prev];
      return updated;
    });

    // Save to Supabase
    const { error: orderError } = await supabase.from('orders').insert({
      id: newOrder.id,
      date: newOrder.date,
      total: newOrder.total,
      status: newOrder.status,
      customerInfo: newOrder.customerInfo
    });

    if (!orderError && newOrder.items.length > 0) {
      const orderItems = newOrder.items.map(item => ({
        order_id: newOrder.id,
        product_id: item.product.id,
        variant: item.variant,
        color: item.color,
        quantity: item.quantity
      }));
      await supabase.from('order_items').insert(orderItems);
    }
  };

  const updateOrderStatus = async (id: string, status: Order['status']) => {
    // Optimistic update
    setOrders(prev => {
      const updated = prev.map(order => order.id === id ? { ...order, status } : order);
      return updated;
    });

    // Supabase update
    await supabase.from('orders').update({ status }).eq('id', id);
  };

  if (!isInitialized) return null;

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};

