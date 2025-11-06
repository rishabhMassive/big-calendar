import { useState } from "react";
import { startOfWeek, addDays, format, parseISO, isSameDay } from "date-fns";
import { useCalendar } from "@/calendar/contexts/calendar-context";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { VEHICLES_MOCK, VEHICLE_ASSIGNMENTS_MOCK, USERS_MOCK } from "@/calendar/mocks";
import { VehicleAssignmentFilters } from "@/calendar/components/week-and-day-view/vehicle-assignment-filters";
import type { IVehicle, IVehicleAssignment, IUser } from "@/calendar/interfaces";

interface VehicleAssignmentBlockProps {
  assignment: IVehicleAssignment;
  user: IUser;
  day: Date;
}

function VehicleAssignmentBlock({ assignment, user, day }: VehicleAssignmentBlockProps) {
  const startDate = parseISO(assignment.startDate);
  const endDate = parseISO(assignment.endDate);
  
  // Calculate position and width based on time
  const dayStart = new Date(day);
  dayStart.setHours(0, 0, 0, 0);
  
  const dayEnd = new Date(day);
  dayEnd.setHours(23, 59, 59, 999);
  
  // Get actual start and end times for this day
  const blockStart = startDate > dayStart ? startDate : dayStart;
  const blockEnd = endDate < dayEnd ? endDate : dayEnd;
  
  // Calculate position as percentage of day (0-100%)
  const startPercent = ((blockStart.getHours() * 60 + blockStart.getMinutes()) / (24 * 60)) * 100;
  const endPercent = ((blockEnd.getHours() * 60 + blockEnd.getMinutes()) / (24 * 60)) * 100;
  const widthPercent = endPercent - startPercent;
  
  const bgColor = assignment.type === 'rental' ? 'bg-blue-200 border-blue-400' : 'bg-purple-200 border-purple-400';
  const textColor = assignment.type === 'rental' ? 'text-blue-900' : 'text-purple-900';
  
  return (
    <div 
      className={cn(
        "absolute bottom-1 top-1 flex items-center justify-start rounded-lg border-2 px-3 py-2 text-xs font-medium shadow-sm",
        bgColor,
        textColor
      )}
      style={{
        left: `${startPercent}%`,
        width: `${widthPercent}%`,
        minWidth: '80px'
      }}
    >
      <div className="flex items-center space-x-2">
        <div className="flex size-6 items-center justify-center rounded-full bg-white/20">
          <div className="size-2 rounded-full bg-current"></div>
        </div>
        <div className="flex-1 truncate">
          <div className="font-bold">{user.name}</div>
          <div className="text-xs opacity-80">{assignment.assignmentId}</div>
        </div>
      </div>
    </div>
  );
}

interface VehicleRowProps {
  vehicle: IVehicle;
  weekDays: Date[];
  assignments: IVehicleAssignment[];
}

function VehicleRow({ vehicle, weekDays, assignments }: VehicleRowProps) {
  return (
    <div className="flex border-b">
      {/* Vehicle info column */}
      <div className="w-52 shrink-0 border-r bg-slate-50 p-4">
        <div className="flex items-center space-x-3">
          <div className="flex h-8 w-10 items-center justify-center rounded-md bg-slate-700">
            <svg className="size-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5H6.5c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.85 7h10.29l1.04 3H5.81l1.04-3zM19 17H5v-5h14v5z"/>
              <circle cx="7.5" cy="14.5" r="1.5"/>
              <circle cx="16.5" cy="14.5" r="1.5"/>
            </svg>
          </div>
          <div className="flex-1">
            <div className="font-semibold text-slate-900">{vehicle.plateNumber}</div>
            <div className="text-xs text-slate-600">{vehicle.model}</div>
          </div>
        </div>
      </div>
      
      {/* Days grid */}
      <div className="grid flex-1 grid-cols-7 divide-x">
        {weekDays.map((day, dayIndex) => {
          const dayAssignments = assignments.filter(assignment => {
            const startDate = parseISO(assignment.startDate);
            const endDate = parseISO(assignment.endDate);
            return (
              (isSameDay(startDate, day) || isSameDay(endDate, day)) ||
              (startDate <= day && endDate >= day)
            );
          });
          
          return (
            <div key={dayIndex} className="relative h-20 bg-white transition-colors hover:bg-gray-50">
              {dayAssignments.map(assignment => {
                const user = USERS_MOCK.find(u => u.id === assignment.userId);
                if (!user) return null;
                
                return (
                  <VehicleAssignmentBlock 
                    key={assignment.id}
                    assignment={assignment}
                    user={user}
                    day={day}
                  />
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function VehicleAssignmentWeekView() {
  const { selectedDate } = useCalendar();
  const [showRental, setShowRental] = useState(true);
  const [showNonRental, setShowNonRental] = useState(true);
  
  const weekStart = startOfWeek(selectedDate);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  
  // Filter assignments based on type
  const filteredAssignments = VEHICLE_ASSIGNMENTS_MOCK.filter(assignment => {
    if (assignment.type === 'rental' && !showRental) return false;
    if (assignment.type === 'non-rental' && !showNonRental) return false;
    return true;
  });
  
  // Group assignments by vehicle
  const assignmentsByVehicle = filteredAssignments.reduce((acc, assignment) => {
    if (!acc[assignment.vehicleId]) {
      acc[assignment.vehicleId] = [];
    }
    acc[assignment.vehicleId].push(assignment);
    return acc;
  }, {} as Record<string, IVehicleAssignment[]>);
  
  return (
    <>
      <div className="flex flex-col items-center justify-center border-b py-4 text-sm text-muted-foreground sm:hidden">
        <p>Vehicle assignment view is not available on smaller devices.</p>
        <p>Please use a larger screen.</p>
      </div>

      <div className="hidden flex-col sm:flex">
        {/* Filters */}
        <VehicleAssignmentFilters 
          showRental={showRental}
          showNonRental={showNonRental}
          onToggleRental={setShowRental}
          onToggleNonRental={setShowNonRental}
        />
        
        {/* Header */}
        <div className="sticky top-0 z-20 flex border-b bg-white">
          {/* Vehicle Lists Label */}
          <div className="flex w-52 shrink-0 items-center border-r bg-slate-100 p-4">
            <div className="font-semibold text-slate-700">Vehicle Lists</div>
          </div>
          
          {/* Week days header */}
          <div className="grid flex-1 grid-cols-7 divide-x">
            {weekDays.map((day, index) => (
              <div key={index} className="bg-gray-50 py-3 text-center">
                <div className="text-xs font-medium uppercase tracking-wide text-gray-600">
                  {format(day, "EE")}
                </div>
                <div className="mt-1 text-lg font-semibold text-gray-900">
                  {format(day, "d")}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vehicle rows */}
        <ScrollArea className="h-[500px]" type="always">
          <div className="divide-y">
            {VEHICLES_MOCK.map(vehicle => (
              <VehicleRow
                key={vehicle.id}
                vehicle={vehicle}
                weekDays={weekDays}
                assignments={assignmentsByVehicle[vehicle.id] || []}
              />
            ))}
          </div>
        </ScrollArea>
        
        {/* Legend */}
        <div className="border-t bg-gray-50 p-4">
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className="size-4 rounded border border-blue-300 bg-blue-100"></div>
              <span className="text-gray-600">Rental</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="size-4 rounded border border-purple-300 bg-purple-100"></div>
              <span className="text-gray-600">Non Rental</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}