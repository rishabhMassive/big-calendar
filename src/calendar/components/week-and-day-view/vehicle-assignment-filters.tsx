import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface VehicleAssignmentFiltersProps {
  showRental: boolean;
  showNonRental: boolean;
  onToggleRental: (show: boolean) => void;
  onToggleNonRental: (show: boolean) => void;
}

export function VehicleAssignmentFilters({
  showRental,
  showNonRental,
  onToggleRental,
  onToggleNonRental,
}: VehicleAssignmentFiltersProps) {
  return (
    <div className="flex items-center gap-4 border-b bg-white p-4">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700">Filter by type:</span>
        
        <Button
          size="sm"
          variant={showNonRental ? "default" : "outline"}
          onClick={() => onToggleNonRental(!showNonRental)}
          className="gap-2"
        >
          <div className="size-2 rounded-full bg-purple-500"></div>
          Non Rental
          <Badge variant="secondary">{showNonRental ? "ON" : "OFF"}</Badge>
        </Button>
        
        <Button
          size="sm"
          variant={showRental ? "default" : "outline"}
          onClick={() => onToggleRental(!showRental)}
          className="gap-2"
        >
          <div className="size-2 rounded-full bg-blue-500"></div>
          Rental
          <Badge variant="secondary">{showRental ? "ON" : "OFF"}</Badge>
        </Button>
      </div>
    </div>
  );
}