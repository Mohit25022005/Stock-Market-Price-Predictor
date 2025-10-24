import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface MetricBoxProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: LucideIcon;
  trend?: "up" | "down" | "neutral";
}

export function MetricBox({ title, value, description, icon: Icon, trend }: MetricBoxProps) {
  return (
    <Card className="glass-card">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
        {trend && (
          <div className="mt-2">
            {trend === "up" && (
              <span className="text-xs text-success">↗ Trending up</span>
            )}
            {trend === "down" && (
              <span className="text-xs text-destructive">↘ Trending down</span>
            )}
            {trend === "neutral" && (
              <span className="text-xs text-muted-foreground">→ Stable</span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
