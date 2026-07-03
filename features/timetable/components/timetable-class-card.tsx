import { Edit3, Trash2, Clock, MapPin, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { ClassEntry } from "../types";
import { formatClassTime, getColorClasses } from "../utils/helpers";

interface TimetableClassCardProps {
  classEntry: ClassEntry;
  onEdit: (cls: ClassEntry) => void;
  onDelete: (id: string) => void;
  compact?: boolean;
}

export function TimetableClassCard({
  classEntry: c,
  onEdit,
  onDelete,
  compact,
}: TimetableClassCardProps) {
  const colors = getColorClasses(c.color);

  return (
    <div
      className={cn(
        "group relative rounded-lg border border-border bg-card p-3 transition-all duration-150 hover:shadow-sm hover:border-foreground/10",
        "border-l-[3px]",
        compact ? "p-2.5" : "p-3",
      )}
      style={{ borderLeftColor: `var(--color-${c.color}-500)` }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p
            className={cn(
              "font-semibold text-foreground truncate",
              compact ? "text-xs" : "text-sm",
            )}
          >
            {c.courseCode}
          </p>
          <p
            className={cn(
              "text-muted-foreground truncate mt-0.5",
              compact ? "text-[11px]" : "text-xs",
            )}
          >
            {c.courseName}
          </p>
        </div>
        <div
          className={cn(
            "flex items-center justify-center rounded-full shrink-0 px-2 py-0.5 font-medium",
            colors.bg,
            compact ? "text-[10px]" : "text-xs",
          )}
        >
          {formatClassTime(c.startTime, c.endTime)}
        </div>
      </div>

      {!compact && (
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="size-3" />
            {c.venue}
          </span>
          <span className="flex items-center gap-1">
            <User className="size-3" />
            {c.lecturer}
          </span>
        </div>
      )}

      <div
        className={cn(
          "absolute right-2 top-2 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150",
        )}
      >
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={() => onEdit(c)}
          aria-label={`Edit ${c.courseCode}`}
        >
          <Edit3 className="size-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground hover:text-error"
          onClick={() => onDelete(c.id)}
          aria-label={`Delete ${c.courseCode}`}
        >
          <Trash2 className="size-3.5" />
        </Button>
      </div>
    </div>
  );
}
