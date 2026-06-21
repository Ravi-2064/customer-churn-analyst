"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/sidebar";
import Header from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings as SettingsIcon, Bell, Shield, Database } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";

export default function SettingsPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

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
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600 mt-1">Configure your churn analytics system</p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Bell className="h-5 w-5 text-blue-600" />
                  <CardTitle>Notification Settings</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium">High Risk Alerts</h3>
                    <p className="text-sm text-gray-600">Get notified when customer risk exceeds threshold</p>
                  </div>
                  <Button variant="outline">Configure</Button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium">Weekly Reports</h3>
                    <p className="text-sm text-gray-600">Receive weekly churn summary via email</p>
                  </div>
                  <Button variant="outline">Configure</Button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium">Real-time Updates</h3>
                    <p className="text-sm text-gray-600">Enable real-time dashboard updates</p>
                  </div>
                  <Button variant="outline">Configure</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-green-600" />
                  <CardTitle>Risk Thresholds</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium">Low Risk Threshold</h3>
                    <p className="text-sm text-gray-600">Customers below this score are considered low risk</p>
                  </div>
                  <span className="text-2xl font-bold text-green-600">30%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium">Medium Risk Threshold</h3>
                    <p className="text-sm text-gray-600">Customers between low and high thresholds</p>
                  </div>
                  <span className="text-2xl font-bold text-yellow-600">60%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium">High Risk Threshold</h3>
                    <p className="text-sm text-gray-600">Customers above this score need immediate attention</p>
                  </div>
                  <span className="text-2xl font-bold text-red-600">60%</span>
                </div>
                <Button className="w-full">Update Thresholds</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Database className="h-5 w-5 text-purple-600" />
                  <CardTitle>Data Management</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium">Data Refresh Rate</h3>
                    <p className="text-sm text-gray-600">How often customer data is updated</p>
                  </div>
                  <span className="font-medium">Every 24 hours</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium">Data Retention</h3>
                    <p className="text-sm text-gray-600">How long historical data is kept</p>
                  </div>
                  <span className="font-medium">2 years</span>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline">Export All Data</Button>
                  <Button variant="outline">Import Data</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <SettingsIcon className="h-5 w-5 text-gray-600" />
                  <CardTitle>System Settings</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium">API Configuration</h3>
                    <p className="text-sm text-gray-600">Configure external API connections</p>
                  </div>
                  <Button variant="outline">Configure</Button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium">Integration Settings</h3>
                    <p className="text-sm text-gray-600">Manage third-party integrations</p>
                  </div>
                  <Button variant="outline">Configure</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
