import { Link, useLocation } from "react-router-dom";
import { TrendingUp, Home, BarChart3, Activity, FileText, Settings, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Predict", href: "/predict", icon: TrendingUp },
  { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
  { name: "Live Monitor", href: "/live", icon: Activity },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "About", href: "/about", icon: Users },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container flex h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="gradient-primary rounded-lg p-2">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">StockPredict AI</h1>
              <p className="text-xs text-muted-foreground">ML-Powered Market Analysis</p>
            </div>
          </div>
          
          <nav className="ml-auto flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span className="hidden md:inline">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-6">
        {children}
      </main>
    </div>
  );
}
