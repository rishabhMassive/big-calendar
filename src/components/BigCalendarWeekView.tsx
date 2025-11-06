"use client";

import { CalendarProvider } from "@/calendar/contexts/calendar-context";
import { ClientContainer } from "@/calendar/components/client-container";

import type { IEvent, IUser } from "@/calendar/interfaces";

interface IBigCalendarWeekViewProps {
  events: IEvent[];
  users: IUser[];
  className?: string;
}

/**
 * BigCalendarWeekView - A standalone week view calendar component
 * 
 * This component provides a full-featured week view calendar that can be easily
 * integrated into any React/Next.js project.
 * 
 * @param events - Array of calendar events to display
 * @param users - Array of users for event filtering
 * @param className - Optional CSS class name for custom styling
 */
export function BigCalendarWeekView({ events, users, className }: IBigCalendarWeekViewProps) {
  return (
    <div className={className}>
      <CalendarProvider events={events} users={users}>
        <ClientContainer view="week" />
      </CalendarProvider>
    </div>
  );
}

// Export types for consumers
export type { IEvent, IUser } from "@/calendar/interfaces";
export type { TEventColor, TBadgeVariant, TWorkingHours, TVisibleHours } from "@/calendar/types";