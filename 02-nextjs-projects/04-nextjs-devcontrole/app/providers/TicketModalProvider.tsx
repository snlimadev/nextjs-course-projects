"use client";

import { createContext, useState, ReactNode } from "react";
import { TicketModal } from "@/app/components/TicketModal";
import { TicketProps } from "@/app/types/ticket.type";

interface TicketModalContextData {
  isVisible: boolean;
  handleModalVisible: () => void;
  setTicketDetails: (detail: TicketProps) => void;
  ticket: TicketProps | undefined;
}

export const TicketModalContext = createContext({} as TicketModalContextData);

export const TicketModalProvider = ({ children }: { children: ReactNode }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [ticket, setTicket] = useState<TicketProps>();

  const handleModalVisible = () => {
    setIsVisible((prev) => !prev);
  };

  const setTicketDetails = (detail: TicketProps) => {
    setTicket(detail);
  };

  return (
    <TicketModalContext.Provider
      value={{
        isVisible,
        handleModalVisible,
        setTicketDetails,
        ticket,
      }}
    >
      {isVisible && <TicketModal />}

      {children}
    </TicketModalContext.Provider>
  );
}