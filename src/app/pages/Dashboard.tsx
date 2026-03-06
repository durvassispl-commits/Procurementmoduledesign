import { useNavigate } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { ShoppingCart, FileText, ClipboardList, MessageSquare, Package, CheckCircle, Receipt } from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();

  const modules = [
    {
      title: "Purchase Requisition",
      description: "Create and manage purchase requisitions",
      icon: ClipboardList,
      path: "/purchase-requisition",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Request for Proposal",
      description: "Manage requests for proposals from vendors",
      icon: FileText,
      path: "/request-for-proposal",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Request for Quotation",
      description: "Send and track quotation requests",
      icon: MessageSquare,
      path: "/request-for-quotation",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Proposal Response",
      description: "Review and manage proposal responses",
      icon: FileText,
      path: "/proposal-response",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "Quotation Response",
      description: "Review and compare quotation responses",
      icon: MessageSquare,
      path: "/quotation-response",
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
    },
    {
      title: "Purchase Order",
      description: "Create and manage purchase orders",
      icon: ShoppingCart,
      path: "/purchase-order",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
    {
      title: "Good Received",
      description: "Record goods received from vendors",
      icon: Package,
      path: "/good-received",
      color: "text-teal-600",
      bgColor: "bg-teal-50",
    },
    {
      title: "Purchase Invoice",
      description: "Manage and process purchase invoices",
      icon: Receipt,
      path: "/purchase-invoice",
      color: "text-pink-600",
      bgColor: "bg-pink-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Procurement Management System</h1>
          <p className="mt-2 text-gray-600">Manage your procurement process from requisition to invoice</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <Card
                key={module.path}
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => navigate(module.path)}
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${module.bgColor} flex items-center justify-center mb-4`}>
                    <Icon className={`h-6 w-6 ${module.color}`} />
                  </div>
                  <CardTitle>{module.title}</CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
