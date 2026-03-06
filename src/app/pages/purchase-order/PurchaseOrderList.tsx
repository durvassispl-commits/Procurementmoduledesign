import { useNavigate } from "react-router";
import Layout from "../../components/Layout";
import { Button } from "../../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";
import { Plus } from "lucide-react";

export default function PurchaseOrderList() {
  const navigate = useNavigate();

  const mockData = [
    {
      id: "PO-001",
      date: "2026-03-04",
      vendor: "Tech Solutions Inc.",
      totalAmount: "$8,750.00",
      deliveryDate: "2026-03-18",
      status: "Approved",
    },
    {
      id: "PO-002",
      date: "2026-03-05",
      vendor: "Office Supplies Co.",
      totalAmount: "$2,340.00",
      deliveryDate: "2026-03-12",
      status: "Sent",
    },
    {
      id: "PO-003",
      date: "2026-03-06",
      vendor: "Industrial Equipment Ltd.",
      totalAmount: "$15,600.00",
      deliveryDate: "2026-03-25",
      status: "Draft",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800";
      case "Sent":
        return "bg-blue-100 text-blue-800";
      case "Draft":
        return "bg-gray-100 text-gray-800";
      case "Cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Layout title="Purchase Order" subtitle="Manage purchase orders">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-600">View and manage all purchase orders</p>
          </div>
          <Button onClick={() => navigate("/purchase-order/new")}>
            <Plus className="mr-2 h-4 w-4" />
            Add New PO
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PO Number</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Delivery Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockData.map((item) => (
                <TableRow key={item.id} className="cursor-pointer hover:bg-gray-50">
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.vendor}</TableCell>
                  <TableCell>{item.totalAmount}</TableCell>
                  <TableCell>{item.deliveryDate}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(item.status)} variant="secondary">
                      {item.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Layout>
  );
}
