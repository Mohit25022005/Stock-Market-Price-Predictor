import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartCard } from "@/components/ChartCard";
import { MetricBox } from "@/components/MetricBox";
import { Activity, DollarSign, TrendingUp, Brain } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

// Mock data
const technicalData = [
  { date: "Mon", rsi: 45, macd: 2.3, price: 150 },
  { date: "Tue", rsi: 52, macd: 1.8, price: 155 },
  { date: "Wed", rsi: 48, macd: 2.1, price: 152 },
  { date: "Thu", rsi: 55, macd: 2.5, price: 158 },
  { date: "Fri", rsi: 60, macd: 3.2, price: 162 },
];

const sentimentData = [
  { name: "Positive", value: 65, color: "hsl(var(--success))" },
  { name: "Neutral", value: 25, color: "hsl(var(--muted-foreground))" },
  { name: "Negative", value: 10, color: "hsl(var(--destructive))" },
];

const fundamentalData = [
  { metric: "Revenue", value: 394, unit: "B" },
  { metric: "EPS", value: 6.15, unit: "" },
  { metric: "P/E Ratio", value: 28.5, unit: "" },
  { metric: "Market Cap", value: 2.8, unit: "T" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2">Analytics Dashboard</h1>
        <p className="text-muted-foreground">
          Comprehensive market analysis across multiple dimensions
        </p>
      </div>

      <Tabs defaultValue="technical" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="technical">Technical Analysis</TabsTrigger>
          <TabsTrigger value="fundamental">Fundamental</TabsTrigger>
          <TabsTrigger value="sentiment">Sentiment</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        {/* Technical Analysis Tab */}
        <TabsContent value="technical" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <MetricBox title="RSI" value="60.2" description="Relative Strength" trend="up" />
            <MetricBox title="MACD" value="3.2" description="Moving Avg Convergence" trend="up" />
            <MetricBox title="MA (50)" value="$158.40" description="50-day average" />
            <MetricBox title="Bollinger" value="±5.2%" description="Volatility bands" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartCard title="RSI Indicator" description="Relative Strength Index over time">
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={technicalData}>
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
                  <Line 
                    type="monotone" 
                    dataKey="rsi" 
                    stroke="hsl(var(--chart-1))" 
                    strokeWidth={2}
                    name="RSI"
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="MACD" description="Moving Average Convergence Divergence">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={technicalData}>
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
                  <Bar dataKey="macd" fill="hsl(var(--chart-2))" name="MACD" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </TabsContent>

        {/* Fundamental Analysis Tab */}
        <TabsContent value="fundamental" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {fundamentalData.map((item, i) => (
              <MetricBox 
                key={i}
                title={item.metric} 
                value={`${item.value}${item.unit}`}
                icon={DollarSign}
              />
            ))}
          </div>

          <ChartCard title="Financial Metrics Comparison" description="Key fundamental indicators">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={fundamentalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="metric" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
                <Bar dataKey="value" fill="hsl(var(--chart-3))" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </TabsContent>

        {/* Sentiment Analysis Tab */}
        <TabsContent value="sentiment" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <MetricBox title="Positive" value="65%" description="Bullish sentiment" trend="up" />
            <MetricBox title="Neutral" value="25%" description="Neutral stance" trend="neutral" />
            <MetricBox title="Negative" value="10%" description="Bearish sentiment" trend="down" />
          </div>

          <ChartCard title="Sentiment Distribution" description="Market sentiment analysis from social media and news">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <MetricBox title="Accuracy" value="95.2%" icon={Brain} trend="up" />
            <MetricBox title="RMSE" value="2.34" icon={Activity} />
            <MetricBox title="Sharpe Ratio" value="1.82" icon={TrendingUp} />
            <MetricBox title="Max Drawdown" value="-8.5%" trend="down" />
          </div>

          <ChartCard title="Model Performance Over Time" description="Prediction accuracy metrics">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={technicalData}>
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
                <Line 
                  type="monotone" 
                  dataKey="price" 
                  stroke="hsl(var(--chart-1))" 
                  strokeWidth={2}
                  name="Price"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
