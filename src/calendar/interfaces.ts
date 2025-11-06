import type { TEventColor } from "@/calendar/types";

export interface IUser {
  id: string;
  name: string;
  picturePath: string | null;
}

export interface IVehicle {
  id: string;
  plateNumber: string;
  model: string;
  type: 'rental' | 'non-rental';
}

export interface IEvent {
  id: number;
  startDate: string;
  endDate: string;
  title: string;
  color: TEventColor;
  description: string;
  user: IUser;
}

export interface IVehicleAssignment {
  id: number;
  vehicleId: string;
  userId: string;
  startDate: string;
  endDate: string;
  assignmentId: string;
  type: 'rental' | 'non-rental';
}
