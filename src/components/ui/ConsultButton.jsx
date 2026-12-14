'use client';

import { FiArrowRight } from 'react-icons/fi';
import { useConsultation } from '../layout/Consultation';

export default function ConsultButton({ children = 'Book a free consultation' }) {
  const open = useConsultation();
  return (
    <button
      type="button"
      onClick={open}
      className="group inline-flex items-center gap-3 rounded-control bg-espresso px-7 py-4 text-sm font-semibold text-paper shadow-lift transition-all duration-500 ease-expo hover:bg-copper hover:shadow-copper active:translate-y-px"
    >
      <span>{children}</span>
      <FiArrowRight className="h-4 w-4 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
    </button>
  );
}
