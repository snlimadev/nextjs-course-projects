import { CustomerProps } from "./customer.type";

export interface TicketProps {
  id: string;
  title: string;
  description: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string | null;
  customerId: string;
  customer: CustomerProps;
}