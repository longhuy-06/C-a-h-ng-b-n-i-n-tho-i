import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface StoreInfo {
  name: string;
  phone: string;
  address: string;
  notifications: {
    newOrder: boolean;
    lowStock: boolean;
    autoReport: boolean;
  };
}

interface StoreContextType {
  storeInfo: StoreInfo;
  updateStoreInfo: (info: Partial<StoreInfo>) => Promise<void>;
  isInitialized: boolean;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false);
  const [storeInfo, setStoreInfo] = useState<StoreInfo>({
    name: 'TechStore - Premium',
    phone: '1900 1234 5678',
    address: '123 Nguyễn Văn Linh, Quận 7, TP.HCM',
    notifications: {
      newOrder: true,
      lowStock: true,
      autoReport: false
    }
  });

  useEffect(() => {
    const fetchStoreInfo = async () => {
      try {
        const { data, error } = await supabase.from('store_settings').select('*').eq('id', 1).maybeSingle();
        if (data) {
          setStoreInfo({
            name: data.name,
            phone: data.phone,
            address: data.address,
            notifications: data.notifications || { newOrder: true, lowStock: true, autoReport: false }
          });
        }
      } catch (err) {
        console.error('Error fetching store info', err);
      } finally {
        setIsInitialized(true);
      }
    };
    fetchStoreInfo();
  }, []);

  const updateStoreInfo = async (info: Partial<StoreInfo>) => {
    const newStoreInfo = { ...storeInfo, ...info };
    setStoreInfo(newStoreInfo);
    try {
      await supabase.from('store_settings').upsert({
        id: 1,
        name: newStoreInfo.name,
        phone: newStoreInfo.phone,
        address: newStoreInfo.address,
        notifications: newStoreInfo.notifications
      });
    } catch (err) {
      console.error('Error updating store info', err);
    }
  };

  return (
    <StoreContext.Provider value={{ storeInfo, updateStoreInfo, isInitialized }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}

