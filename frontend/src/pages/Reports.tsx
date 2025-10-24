import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, FileText } from "lucide-react";

const backtestResults = [
  { date: "2024-01-15", ticker: "AAPL", predicted: 178.50, actual: 180.20, accuracy: "99.1%", model: "LSTM" },
  { date: "2024-01-20", ticker: "TSLA", predicted: 245.00, actual: 242.18, accuracy: "98.8%", model: "Transformer" },
  { date: "2024-01-25", ticker: "GOOGL", predicted: 143.20, actual: 141.85, accuracy: "99.0%", model: "Ensemble" },
  { date: "2024-02-01", ticker: "MSFT", predicted: 382.15, actual: 378.91, accuracy: "99.2%", model: "LSTM" },
  { date: "2024-02-05", ticker: "AMZN", predicted: 179.00, actual: 178.35, accuracy: "99.6%", model: "Transformer" },
];

export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold mb-2">Reports & Backtesting</h1>
          <p className="text-muted-foreground">
            Historical predictions and model performance analysis
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
          <Button className="gap-2">
            <FileText className="h-4 w-4" />
            Generate PDF
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Predictions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>
        
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg Accuracy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">95.2%</div>
            <p className="text-xs text-muted-foreground">Across all models</p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Best Model</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Ensemble</div>
            <p className="text-xs text-muted-foreground">96.8% accuracy</p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">RMSE</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.34</div>
            <p className="text-xs text-muted-foreground">Average error</p>
          </CardContent>
        </Card>
      </div>

      {/* Backtest Results Table */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Backtesting Results</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Ticker</TableHead>
                <TableHead>Predicted</TableHead>
                <TableHead>Actual</TableHead>
                <TableHead>Accuracy</TableHead>
                <TableHead>Model</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {backtestResults.map((result, i) => (
                <TableRow key={i}>
                  <TableCell>{result.date}</TableCell>
                  <TableCell className="font-medium">{result.ticker}</TableCell>
                  <TableCell>${result.predicted}</TableCell>
                  <TableCell>${result.actual}</TableCell>
                  <TableCell className="text-success">{result.accuracy}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-primary/10 text-primary">
                      {result.model}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
