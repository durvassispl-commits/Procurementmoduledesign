import { useNavigate } from "react-router";
import Layout from "../../components/Layout";
import { Button } from "../../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";
import { Plus } from "lucide-react";

export default function PurchaseRequisitionList() {
  const navigate = useNavigate();

  const mockData = [
    {
      id: "PR-001",
      date: "2026-03-01",
      department: "IT Department",
      requestor: "John Doe",
      totalAmount: "$5,250.00",
      status: "Pending",
    },
    {
      id: "PR-002",
      date: "2026-03-03",
      department: "Marketing",
      requestor: "Jane Smith",
      totalAmount: "$3,800.00",
      status: "Approved",
    },
    {
      id: "PR-003",
      date: "2026-03-05",
      department: "Operations",
      requestor: "Mike Johnson",
      totalAmount: "$12,500.00",
      status: "Pending",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Layout title="Purchase Requisition" subtitle="Manage purchase requisitions">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-600">View and manage all purchase requisitions</p>
          </div>
          <Button onClick={() => navigate("/purchase-requisition/new")}>
            <Plus className="mr-2 h-4 w-4" />
            Add New Requisition
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PR Number</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Requestor</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockData.map((item) => (
                <TableRow key={item.id} className="cursor-pointer hover:bg-gray-50">
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.department}</TableCell>
                  <TableCell>{item.requestor}</TableCell>
                  <TableCell>{item.totalAmount}</TableCell>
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
