"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import AttendanceModal from "./attendance-modal";

type AttendanceContextValue = {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
};

const AttendanceContext = createContext<AttendanceContextValue | null>(null);

export function AttendanceProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);
  const value = useMemo(
    () => ({ isOpen, openModal, closeModal }),
    [isOpen, openModal, closeModal],
  );

  return (
    <AttendanceContext.Provider value={value}>
      {children}
      <AttendanceModal open={isOpen} onClose={closeModal} />
    </AttendanceContext.Provider>
  );
}

export function useAttendance() {
  const context = useContext(AttendanceContext);
  if (!context) {
    throw new Error("useAttendance must be used within AttendanceProvider");
  }
  return context;
}
