import { useNavigate } from "react-router";
import Layout from "../../components/Layout";
import { Button } from "../../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";
import { Plus } from "lucide-react";

export default function GoodReceivedList() {
  const navigate = useNavigate();

  const mockData = [
    {
      id: "GR-001",
      poNumber: "PO-001",
      date: "2026-03-18",
      vendor: "Tech Solutions Inc.",
      receivedBy: "John Doe",
      status: "Complete",
    },
    {
      id: "GR-002",
      poNumber: "PO-002",
      date: "2026-03-12",
      vendor: "Office Supplies Co.",
      receivedBy: "Jane Smith",
      status: "Partial",
    },
    {
      id: "GR-003",
      poNumber: "PO-001",
      date: "2026-03-20",
      vendor: "Tech Solutions Inc.",
      receivedBy: "Mike Johnson",
      status: "Complete",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Complete":
        return "bg-green-100 text-green-800";
      case "Partial":
        return "bg-yellow-100 text-yellow-800";
      case "Pending":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Layout title="Good Received" subtitle="Manage goods received notes">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-600">View and manage all goods received</p>
          </div>
          <Button onClick={() => navigate("/good-received/new")}>
            <Plus className="mr-2 h-4 w-4" />
            Add New GRN
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>GRN Number</TableHead>
                <TableHead>PO Number</TableHead>
                <TableHead>Received Date</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Received By</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockData.map((item) => (
                <TableRow key={item.id} className="cursor-pointer hover:bg-gray-50">
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>{item.poNumber}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.vendor}</TableCell>
                  <TableCell>{item.receivedBy}</TableCell>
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
