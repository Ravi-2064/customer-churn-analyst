"use client";

import { useState } from "react";
import Sidebar from "@/components/sidebar";
import Header from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, CheckCircle, AlertCircle, Download } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";

export default function UploadPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [customerFile, setCustomerFile] = useState<File | null>(null);
  const [salesFile, setSalesFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "success" | "error">("idle");
  const [processedData, setProcessedData] = useState<any>(null);

  // Redirect if not authenticated
  if (!isAuthenticated) {
    router.push("/login");
    return null;
  }

  const handleCustomerFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCustomerFile(file);
      setUploadStatus("idle");
    }
  };

  const handleSalesFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSalesFile(file);
      setUploadStatus("idle");
    }
  };

  const processCSV = (file: File): Promise<any[]> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        const lines = text.split("\n");
        const headers = lines[0].split(",");
        const data = lines.slice(1).map((line) => {
          const values = line.split(",");
          const obj: any = {};
          headers.forEach((header, index) => {
            obj[header.trim()] = values[index]?.trim();
          });
          return obj;
        });
        resolve(data);
      };
      reader.onerror = reject;
      reader.readAsText(file);
    });
  };

  const handleUpload = async () => {
    if (!customerFile && !salesFile) {
      alert("Please select at least one file to upload");
      return;
    }

    setUploading(true);
    setUploadStatus("idle");

    try {
      const results: any = {};

      if (customerFile) {
        const customerData = await processCSV(customerFile);
        results.customers = customerData;
      }

      if (salesFile) {
        const salesData = await processCSV(salesFile);
        results.sales = salesData;
      }

      // Simulate API call and processing
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setProcessedData(results);
      setUploadStatus("success");
    } catch (error) {
      console.error("Upload error:", error);
      setUploadStatus("error");
    } finally {
      setUploading(false);
    }
  };

  const downloadTemplate = (type: "customer" | "sales") => {
    const template = type === "customer" 
      ? "id,name,email,company,subscription,monthlyRevenue,signupDate,lastActivity,riskScore,status,usage,supportTickets,npsScore\n1,John Smith,john@example.com,TechCorp,Enterprise,2500,2023-01-15,2024-01-20,15,Active,95,2,9"
      : "id,customerId,amount,date,product,status\n1,1,5000,2024-01-15,Premium Plan,Completed";

    const blob = new Blob([template], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${type}_template.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <div className="lg:ml-64">
        <Header />
        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Upload Data</h1>
            <p className="text-gray-600 mt-1">Upload customer and sales data for churn analysis</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Customer Data Upload */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Customer Data
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-sm text-gray-600 mb-2">
                      Drag and drop your CSV file here, or click to browse
                    </p>
                    <input
                      type="file"
                      accept=".csv"
                      onChange={handleCustomerFileChange}
                      className="hidden"
                      id="customer-upload"
                    />
                    <label
                      htmlFor="customer-upload"
                      className="cursor-pointer text-blue-600 hover:underline text-sm"
                    >
                      Select File
                    </label>
                  </div>

                  {customerFile && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <p className="text-sm font-medium text-blue-900">{customerFile.name}</p>
                      <p className="text-xs text-blue-600">{(customerFile.size / 1024).toFixed(2)} KB</p>
                    </div>
                  )}

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadTemplate("customer")}
                    className="w-full"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Customer Template
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Sales Data Upload */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Sales Data
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-sm text-gray-600 mb-2">
                      Drag and drop your CSV file here, or click to browse
                    </p>
                    <input
                      type="file"
                      accept=".csv"
                      onChange={handleSalesFileChange}
                      className="hidden"
                      id="sales-upload"
                    />
                    <label
                      htmlFor="sales-upload"
                      className="cursor-pointer text-blue-600 hover:underline text-sm"
                    >
                      Select File
                    </label>
                  </div>

                  {salesFile && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <p className="text-sm font-medium text-blue-900">{salesFile.name}</p>
                      <p className="text-xs text-blue-600">{(salesFile.size / 1024).toFixed(2)} KB</p>
                    </div>
                  )}

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadTemplate("sales")}
                    className="w-full"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Sales Template
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Upload Button */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <Button
                onClick={handleUpload}
                disabled={uploading || (!customerFile && !salesFile)}
                className="w-full"
                size="lg"
              >
                {uploading ? "Processing..." : "Upload and Process Data"}
              </Button>
            </CardContent>
          </Card>

          {/* Upload Status */}
          {uploadStatus === "success" && (
            <Card className="border-green-200 bg-green-50 mb-6">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  <div>
                    <h3 className="font-semibold text-green-900">Upload Successful</h3>
                    <p className="text-sm text-green-700">
                      Your data has been processed and is ready for analysis
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {uploadStatus === "error" && (
            <Card className="border-red-200 bg-red-50 mb-6">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                  <div>
                    <h3 className="font-semibold text-red-900">Upload Failed</h3>
                    <p className="text-sm text-red-700">
                      There was an error processing your files. Please try again.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Processed Data Preview */}
          {processedData && (
            <Card>
              <CardHeader>
                <CardTitle>Processed Data Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {processedData.customers && (
                    <div>
                      <h4 className="font-semibold mb-2">Customers ({processedData.customers.length})</h4>
                      <div className="bg-gray-50 rounded-lg p-4 max-h-48 overflow-y-auto">
                        <pre className="text-xs">{JSON.stringify(processedData.customers.slice(0, 5), null, 2)}</pre>
                      </div>
                    </div>
                  )}
                  {processedData.sales && (
                    <div>
                      <h4 className="font-semibold mb-2">Sales Records ({processedData.sales.length})</h4>
                      <div className="bg-gray-50 rounded-lg p-4 max-h-48 overflow-y-auto">
                        <pre className="text-xs">{JSON.stringify(processedData.sales.slice(0, 5), null, 2)}</pre>
                      </div>
                    </div>
                  )}
                </div>
                <Button className="mt-4" onClick={() => router.push("/")}>
                  View Dashboard
                </Button>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
}
