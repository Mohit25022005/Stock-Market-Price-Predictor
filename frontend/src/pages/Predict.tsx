import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChartCard } from "@/components/ChartCard";
import { MetricBox } from "@/components/MetricBox";
import { TrendingUp, Calendar, Brain, Target } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from "recharts";

// Mock data for demonstration
const mockPredictionData = [
  { date: "2024-01", actual: 150, predicted: 148 },
  { date: "2024-02", actual: 155, predicted: 154 },
  { date: "2024-03", actual: 152, predicted: 153 },
  { date: "2024-04", actual: 158, predicted: 157 },
  { date: "2024-05", actual: 162, predicted: 161 },
  { date: "2024-06", actual: 165, predicted: 166 },
  { date: "2024-07", actual: null, predicted: 168 },
  { date: "2024-08", actual: null, predicted: 172 },
];

export default function Predict() {
  const [ticker, setTicker] = useState("");
  const [model, setModel] = useState("lstm");
  const [showResults, setShowResults] = useState(false);

  const handlePredict = () => {
    setShowResults(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2">Stock Price Prediction</h1>
        <p className="text-muted-foreground">
          Enter a stock ticker and configure your prediction parameters
        </p>
      </div>

      {/* Input Form */}
      <div className="glass-card p-6 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="ticker">Stock Ticker</Label>
            <Input
              id="ticker"
              placeholder="e.g., AAPL, TSLA"
              value={ticker}
              onChange={(e) => setTicker(e.target.value.toUpperCase())}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="model">ML Model</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger id="model">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="lstm">LSTM</SelectItem>
                <SelectItem value="transformer">Transformer</SelectItem>
                <SelectItem value="ensemble">Ensemble</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="timeframe">Time Frame</Label>
            <Select defaultValue="30">
              <SelectTrigger id="timeframe">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">7 Days</SelectItem>
                <SelectItem value="30">30 Days</SelectItem>
                <SelectItem value="90">90 Days</SelectItem>
                <SelectItem value="365">1 Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button 
          className="mt-4 w-full md:w-auto gap-2" 
          onClick={handlePredict}
          disabled={!ticker}
        >
          <TrendingUp className="h-4 w-4" />
          Generate Prediction
        </Button>
      </div>

      {/* Results */}
      {showResults && (
        <div className="space-y-6 animate-fade-in">
          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <MetricBox
              title="Predicted Price"
              value="$172.50"
              description="Next 30 days"
              icon={Target}
              trend="up"
            />
            <MetricBox
              title="Confidence"
              value="92%"
              description="Model certainty"
              icon={Brain}
            />
            <MetricBox
              title="RMSE"
              value="2.34"
              description="Prediction error"
            />
            <MetricBox
              title="Sharpe Ratio"
              value="1.82"
              description="Risk-adjusted return"
            />
          </div>

          {/* Main Prediction Chart */}
          <ChartCard 
            title="Price Prediction Chart"
            description={`${ticker || "STOCK"} price forecast using ${model.toUpperCase()} model`}
          >
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={mockPredictionData}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="date" 
                  stroke="hsl(var(--muted-foreground))"
                />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="hsl(var(--chart-1))" 
                  fillOpacity={1}
                  fill="url(#colorActual)"
                  name="Actual Price"
                  strokeWidth={2}
                />
                <Area 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="hsl(var(--chart-2))" 
                  fillOpacity={1}
                  fill="url(#colorPredicted)"
                  name="Predicted Price"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Confidence Interval */}
          <ChartCard 
            title="Confidence Interval"
            description="Prediction uncertainty bounds"
          >
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={mockPredictionData.slice(4)}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="hsl(var(--chart-2))" 
                  fill="hsl(var(--chart-2) / 0.2)"
                  name="Prediction"
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      )}
    </div>
  );
}
