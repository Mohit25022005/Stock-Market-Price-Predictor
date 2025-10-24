import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface StockCardProps {
  ticker: string;
  price: number;
  change: number;
  changePercent: number;
  prediction?: number;
}

export function StockCard({ ticker, price, change, changePercent, prediction }: StockCardProps) {
  const isPositive = change >= 0;

  return (
    <Card className="glass-card">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{ticker}</CardTitle>
        {isPositive ? (
          <TrendingUp className="h-4 w-4 text-success" />
        ) : (
          <TrendingDown className="h-4 w-4 text-destructive" />
        )}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">${price.toFixed(2)}</div>
        <div className="flex items-center gap-2">
          <p
            className={cn(
              "text-xs font-medium",
              isPositive ? "text-success" : "text-destructive"
            )}
          >
            {isPositive ? "+" : ""}
            {change.toFixed(2)} ({changePercent.toFixed(2)}%)
          </p>
        </div>
        {prediction && (
          <p className="text-xs text-muted-foreground mt-1">
            Predicted: ${prediction.toFixed(2)}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
