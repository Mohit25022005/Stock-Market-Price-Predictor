import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Mail, Brain, Target, Zap } from "lucide-react";

const team = [
  { name: "HITANSHI ARORA", role: "", email: "hitanshi@example.com" },
  { name: "MOHIT SWARNKAR", role: "", email: "mohit@example.com" },
  { name: "HARSH SHARMA", role: "", email: "harsh@example.com" },
  { name: "JAGRAT SHIVHARE", role: "", email: "jagrat@example.com" },
];

const objectives = [
  {
    icon: Brain,
    title: "Advanced ML Integration",
    description: "Combine LSTM, Transformers, and Ensemble models for superior prediction accuracy",
  },
  {
    icon: Target,
    title: "Multi-Factor Analysis",
    description: "Integrate technical indicators, fundamental data, and sentiment analysis",
  },
  {
    icon: Zap,
    title: "Real-Time Processing",
    description: "Deliver instant predictions with anomaly detection and risk assessment",
  },
];

export default function About() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-4xl font-bold mb-2">About the Project</h1>
        <p className="text-muted-foreground">
          Stock Market Price Prediction System powered by hybrid machine learning
        </p>
      </div>

      {/* Project Overview */}
      <section>
        <h2 className="text-3xl font-bold mb-6">Project Overview</h2>
        <Card className="glass-card">
          <CardContent className="pt-6">
            <p className="text-lg mb-4">
              Our Stock Market Price Prediction System leverages cutting-edge machine learning 
              technologies to forecast stock prices with unprecedented accuracy. By combining 
              technical analysis, fundamental data, and sentiment analysis, we provide 
              comprehensive insights for informed trading decisions.
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              <Badge variant="secondary">React</Badge>
              <Badge variant="secondary">TailwindCSS</Badge>
              <Badge variant="secondary">Recharts</Badge>
              <Badge variant="secondary">LSTM</Badge>
              <Badge variant="secondary">Transformers</Badge>
              <Badge variant="secondary">Ensemble Learning</Badge>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Objectives */}
      <section>
        <h2 className="text-3xl font-bold mb-6">Key Objectives</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {objectives.map((obj, i) => (
            <Card key={i} className="glass-card">
              <CardHeader>
                <div className="gradient-primary rounded-lg p-3 w-fit mb-2">
                  <obj.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle>{obj.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{obj.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Team */}
      <section>
        <h2 className="text-3xl font-bold mb-6">Meet the Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <Card key={i} className="glass-card hover-scale">
              <CardHeader>
                <div className="w-20 h-20 rounded-full gradient-primary mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <CardTitle className="text-center text-lg">{member.name}</CardTitle>
                <p className="text-center text-sm text-muted-foreground">{member.role}</p>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center gap-3">
                  <a href={`mailto:${member.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                    <Mail className="h-5 w-5" />
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Github className="h-5 w-5" />
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Innovation */}
      <section>
        <h2 className="text-3xl font-bold mb-6">Innovation & Technology</h2>
        <Card className="glass-card">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Hybrid ML Architecture</h3>
                <p className="text-muted-foreground">
                  Our system uniquely combines LSTM networks for temporal pattern recognition, 
                  Transformers for attention-based analysis, and Ensemble methods to aggregate 
                  predictions for maximum accuracy.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Real-Time Analysis</h3>
                <p className="text-muted-foreground">
                  Integration with live market data feeds enables instant anomaly detection, 
                  volatility alerts, and dynamic model retraining for adaptive predictions.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Comprehensive Data Integration</h3>
                <p className="text-muted-foreground">
                  We analyze technical indicators (RSI, MACD, Bollinger Bands), fundamental 
                  metrics (EPS, P/E ratios), and social sentiment from news and Twitter to 
                  provide holistic market insights.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
