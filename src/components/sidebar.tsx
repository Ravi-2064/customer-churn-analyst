"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  TrendingDown, 
  BarChart3, 
  Settings,
  Menu,
  X,
  Upload,
  LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/auth-context";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Customers", href: "/customers", icon: Users },
  { name: "Churn Analysis", href: "/churn-analysis", icon: TrendingDown },
  { name: "Upload Data", href: "/upload", icon: Upload },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <>
      {/* Mobile menu button - only render after mount to prevent hydration mismatch */}
      {isMounted && (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white shadow-md"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white p-6 transition-transform duration-300 z-40",
          isMounted && isOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0"
        )}
      >
        <div className="mb-8">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <TrendingDown className="h-8 w-8" />
            ChurnAI
          </h1>
          <p className="text-blue-200 text-sm mt-1">Customer Analytics</p>
        </div>

        <nav className="space-y-2">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </a>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          {isAuthenticated && user && (
            <div className="bg-blue-800/50 rounded-lg p-4 mb-3">
              <p className="text-sm font-medium text-white">{user.name}</p>
              <p className="text-xs text-blue-200">{user.email}</p>
            </div>
          )}
          {isAuthenticated && (
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-white"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          )}
          <div className="bg-blue-800/50 rounded-lg p-4 mt-3">
            <p className="text-sm text-blue-200">Need help?</p>
            <p className="text-xs text-blue-300 mt-1">Contact support</p>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile - only render after mount */}
      {isMounted && isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
