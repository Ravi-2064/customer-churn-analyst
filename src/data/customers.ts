export interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  subscription: "Basic" | "Premium" | "Enterprise";
  monthlyRevenue: number;
  signupDate: string;
  lastActivity: string;
  riskScore: number;
  status: "Active" | "At Risk" | "Churned";
  usage: number;
  supportTickets: number;
  npsScore: number;
}

export const customers: Customer[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john.smith@techcorp.com",
    company: "TechCorp Inc",
    subscription: "Enterprise",
    monthlyRevenue: 2500,
    signupDate: "2023-01-15",
    lastActivity: "2024-01-20",
    riskScore: 15,
    status: "Active",
    usage: 95,
    supportTickets: 2,
    npsScore: 9
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah.j@innovate.io",
    company: "Innovate.io",
    subscription: "Premium",
    monthlyRevenue: 1200,
    signupDate: "2023-03-22",
    lastActivity: "2024-01-18",
    riskScore: 35,
    status: "Active",
    usage: 78,
    supportTickets: 5,
    npsScore: 7
  },
  {
    id: "3",
    name: "Michael Chen",
    email: "mchen@startup.co",
    company: "Startup Co",
    subscription: "Basic",
    monthlyRevenue: 400,
    signupDate: "2023-06-10",
    lastActivity: "2024-01-10",
    riskScore: 72,
    status: "At Risk",
    usage: 45,
    supportTickets: 8,
    npsScore: 4
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily.d@enterprise.com",
    company: "Enterprise Solutions",
    subscription: "Enterprise",
    monthlyRevenue: 3500,
    signupDate: "2022-11-05",
    lastActivity: "2024-01-19",
    riskScore: 8,
    status: "Active",
    usage: 98,
    supportTickets: 1,
    npsScore: 10
  },
  {
    id: "5",
    name: "Robert Wilson",
    email: "rwilson@mediagroup.net",
    company: "Media Group",
    subscription: "Premium",
    monthlyRevenue: 1500,
    signupDate: "2023-04-18",
    lastActivity: "2023-12-28",
    riskScore: 85,
    status: "At Risk",
    usage: 32,
    supportTickets: 12,
    npsScore: 3
  },
  {
    id: "6",
    name: "Lisa Anderson",
    email: "lisa.a@cloudtech.com",
    company: "CloudTech",
    subscription: "Enterprise",
    monthlyRevenue: 2800,
    signupDate: "2022-09-12",
    lastActivity: "2024-01-21",
    riskScore: 12,
    status: "Active",
    usage: 92,
    supportTickets: 3,
    npsScore: 8
  },
  {
    id: "7",
    name: "David Brown",
    email: "dbrown@retailify.com",
    company: "Retailify",
    subscription: "Basic",
    monthlyRevenue: 350,
    signupDate: "2023-08-30",
    lastActivity: "2023-11-15",
    riskScore: 92,
    status: "Churned",
    usage: 15,
    supportTickets: 15,
    npsScore: 2
  },
  {
    id: "8",
    name: "Jennifer Martinez",
    email: "jmartinez@fintech.pro",
    company: "FinTech Pro",
    subscription: "Premium",
    monthlyRevenue: 1800,
    signupDate: "2023-02-28",
    lastActivity: "2024-01-17",
    riskScore: 28,
    status: "Active",
    usage: 82,
    supportTickets: 4,
    npsScore: 8
  },
  {
    id: "9",
    name: "James Taylor",
    email: "jtaylor@logistics.net",
    company: "Logistics Net",
    subscription: "Enterprise",
    monthlyRevenue: 4200,
    signupDate: "2022-07-20",
    lastActivity: "2024-01-22",
    riskScore: 5,
    status: "Active",
    usage: 99,
    supportTickets: 0,
    npsScore: 10
  },
  {
    id: "10",
    name: "Amanda White",
    email: "awhite@healthcare.io",
    company: "HealthCare IO",
    subscription: "Premium",
    monthlyRevenue: 1350,
    signupDate: "2023-05-15",
    lastActivity: "2024-01-14",
    riskScore: 45,
    status: "Active",
    usage: 68,
    supportTickets: 6,
    npsScore: 6
  }
];

export const churnMetrics = {
  totalCustomers: 1250,
  activeCustomers: 1080,
  atRiskCustomers: 120,
  churnedCustomers: 50,
  churnRate: 4.0,
  monthlyRevenue: 2850000,
  revenueAtRisk: 340000,
  avgCustomerLifetime: 18,
  retentionRate: 96
};
