import { StockCard } from "@/components/StockCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, TrendingUp } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const mockStocks = [
  { ticker: "AAPL", price: 178.32, change: 2.45, changePercent: 1.39, prediction: 180.50 },
  { ticker: "TSLA", price: 242.18, change: -3.21, changePercent: -1.31, prediction: 245.00 },
  { ticker: "GOOGL", price: 141.85, change: 1.67, changePercent: 1.19, prediction: 143.20 },
  { ticker: "MSFT", price: 378.91, change: 4.23, changePercent: 1.13, prediction: 382.15 },
  { ticker: "AMZN", price: 178.35, change: -1.12, changePercent: -0.62, prediction: 179.00 },
  { ticker: "META", price: 482.67, change: 8.94, changePercent: 1.89, prediction: 490.00 },
];

const alerts = [
  { type: "anomaly", ticker: "TSLA", message: "Unusual trading volume detected" },
  { type: "prediction", ticker: "AAPL", message: "Strong upward trend predicted" },
  { type: "volatility", ticker: "META", message: "High volatility expected" },
];

export default function LiveMonitor() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2">Live Market Monitor</h1>
        <p className="text-muted-foreground">
          Real-time stock prices and prediction updates
        </p>
      </div>

      {/* Alerts Section */}
      <div className="space-y-3">
        {alerts.map((alert, i) => (
          <Alert key={i} className="glass-card animate-fade-in">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle className="flex items-center gap-2">
              <Badge variant="outline">{alert.ticker}</Badge>
              {alert.type === "anomaly" && "Anomaly Detection"}
              {alert.type === "prediction" && "Prediction Alert"}
              {alert.type === "volatility" && "Volatility Warning"}
            </AlertTitle>
            <AlertDescription>{alert.message}</AlertDescription>
          </Alert>
        ))}
      </div>

      {/* Live Stock Grid */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Monitored Stocks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockStocks.map((stock) => (
            <div key={stock.ticker} className="animate-fade-in">
              <StockCard {...stock} />
            </div>
          ))}
        </div>
      </div>

      {/* Market Summary */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Market Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Advancing</p>
              <p className="text-2xl font-bold text-success">4</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Declining</p>
              <p className="text-2xl font-bold text-destructive">2</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg Change</p>
              <p className="text-2xl font-bold">+0.89%</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Alerts</p>
              <p className="text-2xl font-bold">{alerts.length}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
