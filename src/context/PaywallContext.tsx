'use client';

import React, { createContext, useContext, useState } from 'react';

export type RequiredTier = 'PREMIUM' | 'VIP';

export interface PaywallTriggerData {
  requiredTier: RequiredTier;
  title: string;
  thumbnailUrl?: string;
  itemType?: 'video' | 'gallery' | 'short';
}

interface PaywallContextType {
  isOpen: boolean;
  data: PaywallTriggerData | null;
  openPaywall: (data: PaywallTriggerData) => void;
  closePaywall: () => void;
}

const PaywallContext = createContext<PaywallContextType | undefined>(undefined);

export function PaywallProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState<PaywallTriggerData | null>(null);

  const openPaywall = (triggerData: PaywallTriggerData) => {
    setData(triggerData);
    setIsOpen(true);
  };

  const closePaywall = () => {
    setIsOpen(false);
  };

  return (
    <PaywallContext.Provider
      value={{
        isOpen,
        data,
        openPaywall,
        closePaywall,
      }}
    >
      {children}
    </PaywallContext.Provider>
  );
}

export function usePaywall() {
  const context = useContext(PaywallContext);
  if (!context) {
    throw new Error('usePaywall must be used within a PaywallProvider');
  }
  return context;
}
