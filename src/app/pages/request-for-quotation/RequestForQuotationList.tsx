import { useNavigate } from "react-router";
import Layout from "../../components/Layout";
import { Button } from "../../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";
import { Plus } from "lucide-react";

export default function RequestForQuotationList() {
  const navigate = useNavigate();

  const mockData = [
    {
      id: "RFQ-001",
      date: "2026-03-01",
      vendor: "Tech Solutions Inc.",
      items: 5,
      dueDate: "2026-03-10",
      status: "Sent",
    },
    {
      id: "RFQ-002",
      date: "2026-03-03",
      vendor: "Office Supplies Co.",
      items: 8,
      dueDate: "2026-03-12",
      status: "Sent",
    },
    {
      id: "RFQ-003",
      date: "2026-03-05",
      vendor: "Industrial Equipment Ltd.",
      items: 3,
      dueDate: "2026-03-15",
      status: "Draft",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Sent":
        return "bg-blue-100 text-blue-800";
      case "Draft":
        return "bg-gray-100 text-gray-800";
      case "Responded":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Layout title="Request for Quotation" subtitle="Manage requests for quotations">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-600">View and manage all requests for quotations</p>
          </div>
          <Button onClick={() => navigate("/request-for-quotation/new")}>
            <Plus className="mr-2 h-4 w-4" />
            Add New RFQ
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>RFQ Number</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockData.map((item) => (
                <TableRow key={item.id} className="cursor-pointer hover:bg-gray-50">
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.vendor}</TableCell>
                  <TableCell>{item.items}</TableCell>
                  <TableCell>{item.dueDate}</TableCell>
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
