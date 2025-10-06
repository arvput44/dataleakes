import { Calendar, Eye, MoreVertical } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ReportCardProps {
  id: string;
  status: "new" | "in-progress" | "closed";
  preview: string;
  timestamp: string;
  filesCount?: number;
}

export function ReportCard({ id, status, preview, timestamp, filesCount }: ReportCardProps) {
  const statusConfig = {
    new: { variant: "default" as const, label: "New" },
    "in-progress": { variant: "secondary" as const, label: "In Progress" },
    closed: { variant: "outline" as const, label: "Closed" },
  };

  const config = statusConfig[status];

  return (
    <Card className="hover-elevate cursor-pointer" data-testid={`card-report-${id}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-3">
        <div className="flex items-center gap-2 min-w-0">
          <Badge variant={config.variant}>{config.label}</Badge>
          <span className="text-sm font-mono text-muted-foreground truncate">#{id}</span>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" data-testid={`button-menu-${id}`}>
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem data-testid={`button-view-${id}`}>
              <Eye className="h-4 w-4 mr-2" />
              View Details
            </DropdownMenuItem>
            <DropdownMenuItem>Change Status</DropdownMenuItem>
            <DropdownMenuItem>Add Note</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm line-clamp-3 text-foreground">{preview}</p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{timestamp}</span>
          </div>
          {filesCount && filesCount > 0 && (
            <span>{filesCount} attachment{filesCount > 1 ? 's' : ''}</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
