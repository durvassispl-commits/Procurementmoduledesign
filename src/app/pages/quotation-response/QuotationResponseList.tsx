import { useNavigate } from "react-router";
import Layout from "../../components/Layout";
import { Button } from "../../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";
import { Plus } from "lucide-react";

export default function QuotationResponseList() {
  const navigate = useNavigate();

  const mockData = [
    {
      id: "QR-001",
      rfqNumber: "RFQ-001",
      vendor: "Tech Solutions Inc.",
      receivedDate: "2026-03-08",
      totalAmount: "$8,750.00",
      status: "Received",
    },
    {
      id: "QR-002",
      rfqNumber: "RFQ-002",
      vendor: "Office Supplies Co.",
      receivedDate: "2026-03-10",
      totalAmount: "$2,340.00",
      status: "Accepted",
    },
    {
      id: "QR-003",
      rfqNumber: "RFQ-001",
      vendor: "Alternative Tech Ltd.",
      receivedDate: "2026-03-09",
      totalAmount: "$9,200.00",
      status: "Rejected",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Accepted":
        return "bg-green-100 text-green-800";
      case "Received":
        return "bg-blue-100 text-blue-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Layout title="Quotation Response" subtitle="Manage quotation responses">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-600">View and manage all quotation responses</p>
          </div>
          <Button onClick={() => navigate("/quotation-response/new")}>
            <Plus className="mr-2 h-4 w-4" />
            Add New Response
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Response ID</TableHead>
                <TableHead>RFQ Number</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Received Date</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockData.map((item) => (
                <TableRow key={item.id} className="cursor-pointer hover:bg-gray-50">
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>{item.rfqNumber}</TableCell>
                  <TableCell>{item.vendor}</TableCell>
                  <TableCell>{item.receivedDate}</TableCell>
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
