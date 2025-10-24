import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, BarChart3, Activity, Brain, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Predictions",
      description: "Advanced LSTM and Transformer models for accurate forecasting",
    },
    {
      icon: BarChart3,
      title: "Multi-Factor Analysis",
      description: "Technical, fundamental, and sentiment analysis in one platform",
    },
    {
      icon: Activity,
      title: "Real-Time Monitoring",
      description: "Live price tracking with anomaly detection alerts",
    },
    {
      icon: Shield,
      title: "Risk Assessment",
      description: "Comprehensive performance metrics and confidence intervals",
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl gradient-primary p-12 text-white">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-5xl font-bold mb-4 animate-fade-in">
            Stock Market Price Prediction System
          </h1>
          <p className="text-xl mb-8 text-white/90 animate-fade-in">
            Leverage hybrid machine learning models combining LSTM, Transformers, and Ensemble 
            techniques to predict stock prices with unprecedented accuracy.
          </p>
          <div className="flex gap-4 animate-fade-in">
            <Link to="/predict">
              <Button size="lg" variant="secondary" className="gap-2">
                <TrendingUp className="h-5 w-5" />
                Start Prediction
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20">
                <BarChart3 className="h-5 w-5" />
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section>
        <h2 className="text-3xl font-bold mb-6">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="glass-card hover-scale">
              <CardContent className="pt-6">
                <div className="gradient-primary rounded-lg p-3 w-fit mb-4">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Quick Stats */}
      <section>
        <h2 className="text-3xl font-bold mb-6">System Capabilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-primary mb-2">95%+</div>
              <p className="text-sm text-muted-foreground">Prediction Accuracy</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-accent mb-2">3</div>
              <p className="text-sm text-muted-foreground">ML Model Types</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-success mb-2">Real-time</div>
              <p className="text-sm text-muted-foreground">Market Analysis</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center py-12">
        <h2 className="text-3xl font-bold mb-4">Ready to start predicting?</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Enter a stock ticker, select your preferred model, and get instant predictions 
          backed by comprehensive technical and sentiment analysis.
        </p>
        <Link to="/predict">
          <Button size="lg" className="gap-2">
            <Zap className="h-5 w-5" />
            Get Started Now
          </Button>
        </Link>
      </section>
    </div>
  );
}
