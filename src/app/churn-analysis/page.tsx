"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/sidebar";
import Header from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { customers } from "@/data/customers";
import { useAuth } from "@/contexts/auth-context";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend
} from "recharts";
import { AlertTriangle, TrendingUp, TrendingDown, Target } from "lucide-react";

const churnFactors = [
  { factor: "Price", value: 65 },
  { factor: "Support", value: 45 },
  { factor: "Product", value: 30 },
  { factor: "Competition", value: 55 },
  { factor: "Usage", value: 70 },
  { factor: "Onboarding", value: 40 },
];

const churnBySubscription = [
  { name: "Basic", churned: 15, active: 35 },
  { name: "Premium", churned: 8, active: 45 },
  { name: "Enterprise", churned: 3, active: 20 },
];

const churnPredictions = [
  { customer: "Michael Chen", company: "Startup Co", risk: 72, probability: 78, reason: "Low usage, high support tickets" },
  { customer: "Robert Wilson", company: "Media Group", risk: 85, probability: 82, reason: "Declining engagement, payment issues" },
  { customer: "Amanda White", company: "HealthCare IO", risk: 45, probability: 52, reason: "Moderate usage, recent complaints" },
];

export default function ChurnAnalysisPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const highRiskCustomers = customers.filter(c => c.riskScore > 60);
  const avgRiskScore = Math.round(customers.reduce((acc, c) => acc + c.riskScore, 0) / customers.length);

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
            <h1 className="text-3xl font-bold text-gray-900">Churn Analysis</h1>
            <p className="text-gray-600 mt-1">Deep dive into churn patterns and predictions</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  High Risk Customers
                </CardTitle>
                <AlertTriangle className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{highRiskCustomers.length}</div>
                <p className="text-xs text-gray-500 mt-1">Risk score {"&gt;"} 60%</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Average Risk Score
                </CardTitle>
                <Target className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{avgRiskScore}%</div>
                <p className="text-xs text-gray-500 mt-1">Across all customers</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Churn Prediction Accuracy
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">87%</div>
                <p className="text-xs text-gray-500 mt-1">Model confidence</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle>Churn Factors Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <RadarChart data={churnFactors}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="factor" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar
                      name="Impact Score"
                      dataKey="value"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.6}
                    />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Churn by Subscription Tier</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={churnBySubscription}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="active" fill="#22c55e" name="Active" />
                    <Bar dataKey="churned" fill="#ef4444" name="Churned" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Churn Predictions */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>AI-Powered Churn Predictions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {churnPredictions.map((prediction, index) => (
                  <div
                    key={index}
                    className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{prediction.customer}</h3>
                        <p className="text-sm text-gray-600">{prediction.company}</p>
                      </div>
                      <Badge 
                        variant={prediction.probability > 70 ? "destructive" : "warning"}
                      >
                        {prediction.probability}% probability
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mb-2">
                      <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Risk Score</span>
                          <span className="font-medium">{prediction.risk}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              prediction.risk > 70 ? "bg-red-500" : "bg-yellow-500"
                            }`}
                            style={{ width: `${prediction.risk}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Primary reason:</span> {prediction.reason}
                    </p>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" variant="outline">
                        View Profile
                      </Button>
                      <Button size="sm" variant="default">
                        Take Action
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>Retention Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Proactive Outreach</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Contact customers with risk scores above 50% within 48 hours of flagging
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Target className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Personalized Offers</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Create targeted retention offers based on subscription tier and usage patterns
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-lg">
                  <div className="bg-purple-100 p-2 rounded-full">
                    <AlertTriangle className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Support Optimization</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Prioritize support tickets from high-risk customers to reduce friction
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
