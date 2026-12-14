'use client';

import { createContext, useCallback, useContext, useState } from 'react';
import ConsultationModal from '../ui/ConsultationModal';

const ConsultationContext = createContext(() => {});

/* Returns the function that opens the consultation dialog. */
export const useConsultation = () => useContext(ConsultationContext);

export function ConsultationProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <ConsultationContext.Provider value={open}>
      {children}
      <ConsultationModal isOpen={isOpen} onClose={close} />
    </ConsultationContext.Provider>
  );
}
