import { createContext, useContext, useState, ReactNode } from 'react';

type Role = 'customer' | 'admin';

interface RoleContextType {
  role: Role;
  toggleRole: () => void;
  isAdmin: boolean;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>('customer');

  const toggleRole = () => setRole(prev => (prev === 'customer' ? 'admin' : 'customer'));

  return (
    <RoleContext.Provider value={{ role, toggleRole, isAdmin: role === 'admin' }}>
      {children}
    </RoleContext.Provider>
  );
}

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) throw new Error('useRole must be used within a RoleProvider');
  return context;
};
