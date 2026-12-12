'use client';
import { createContext, useContext, useEffect, useState } from 'react';

const RoleCtx = createContext({ role: 'contractor', setRole: () => {} });

export function RoleProvider({ children }) {
  const [role, setRoleState] = useState('contractor');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('lh-role');
      if (saved && ['contractor', 'owner', 'consultant'].includes(saved)) setRoleState(saved);
    } catch (e) {}
  }, []);

  const setRole = (next) => {
    setRoleState(next);
    try {
      window.localStorage.setItem('lh-role', next);
    } catch (e) {}
  };

  return <RoleCtx.Provider value={{ role, setRole }}>{children}</RoleCtx.Provider>;
}

export function useRole() {
  return useContext(RoleCtx);
}
