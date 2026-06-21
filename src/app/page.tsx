"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/sidebar";
import Header from "@/components/header";
import KPICard from "@/components/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  TrendingDown, 
  DollarSign, 
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { churnMetrics, customers } from "@/data/customers";
import { useAuth } from "@/contexts/auth-context";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

const churnData = [
  { month: "Aug", churn: 3.2 },
  { month: "Sep", churn: 3.8 },
  { month: "Oct", churn: 4.1 },
  { month: "Nov", churn: 3.9 },
  { month: "Dec", churn: 4.5 },
  { month: "Jan", churn: 4.0 },
];

const revenueData = [
  { month: "Aug", revenue: 2.4 },
  { month: "Sep", revenue: 2.5 },
  { month: "Oct", revenue: 2.6 },
  { month: "Nov", revenue: 2.7 },
  { month: "Dec", churn: 2.8 },
  { month: "Jan", revenue: 2.85 },
];

const subscriptionData = [
  { name: "Basic", value: 35, color: "#3b82f6" },
  { name: "Premium", value: 45, color: "#8b5cf6" },
  { name: "Enterprise", value: 20, color: "#06b6d4" },
];

const riskDistribution = [
  { name: "Low Risk", value: 75, color: "#22c55e" },
  { name: "Medium Risk", value: 15, color: "#f59e0b" },
  { name: "High Risk", value: 10, color: "#ef4444" },
];

export default function Dashboard() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const atRiskCustomers = customers.filter(c => c.status === "At Risk").slice(0, 5);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <div className="lg:ml-64">
        <Header />
        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Overview of customer churn metrics</p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <KPICard
              title="Total Customers"
              value={churnMetrics.totalCustomers.toLocaleString()}
              change="+12.5% from last month"
              changeType="positive"
              icon={Users}
              description="Active customer base"
            />
            <KPICard
              title="Churn Rate"
              value={`${churnMetrics.churnRate}%`}
              change="-0.5% from last month"
              changeType="positive"
              icon={TrendingDown}
              description="Monthly churn percentage"
            />
            <KPICard
              title="Monthly Revenue"
              value={`$${(churnMetrics.monthlyRevenue / 1000000).toFixed(2)}M`}
              change="+8.2% from last month"
              changeType="positive"
              icon={DollarSign}
              description="Total MRR"
            />
            <KPICard
              title="At Risk Customers"
              value={churnMetrics.atRiskCustomers}
              change="+5 from last week"
              changeType="negative"
              icon={AlertTriangle}
              description="Customers needing attention"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle>Churn Rate Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={churnData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="churn" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      name="Churn Rate (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Subscription Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={subscriptionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {subscriptionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle>Risk Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={riskDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6" name="Percentage (%)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>High Risk Customers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {atRiskCustomers.map((customer) => (
                    <div
                      key={customer.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{customer.name}</p>
                        <p className="text-sm text-gray-600">{customer.company}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="warning">Risk: {customer.riskScore}%</Badge>
                        <p className="text-xs text-gray-500 mt-1">${customer.monthlyRevenue}/mo</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Revenue at Risk Alert */}
          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="text-red-800">Revenue at Risk Alert</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-red-800">
                    ${churnMetrics.revenueAtRisk.toLocaleString()}
                  </p>
                  <p className="text-red-600 mt-1">
                    Monthly revenue from at-risk customers
                  </p>
                </div>
                <AlertTriangle className="h-12 w-12 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
