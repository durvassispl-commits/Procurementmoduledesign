import { useNavigate } from "react-router";
import Layout from "../../components/Layout";
import { Button } from "../../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";
import { Plus } from "lucide-react";

export default function ProposalResponseList() {
  const navigate = useNavigate();

  const mockData = [
    {
      id: "PR-001",
      rfpNumber: "RFP-001",
      vendor: "Tech Solutions Inc.",
      submittedDate: "2026-03-10",
      amount: "$125,000.00",
      status: "Under Review",
    },
    {
      id: "PR-002",
      rfpNumber: "RFP-001",
      vendor: "Digital Systems Corp.",
      submittedDate: "2026-03-12",
      amount: "$118,500.00",
      status: "Under Review",
    },
    {
      id: "PR-003",
      rfpNumber: "RFP-002",
      vendor: "Marketing Pros Ltd.",
      submittedDate: "2026-03-08",
      amount: "$45,000.00",
      status: "Accepted",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Accepted":
        return "bg-green-100 text-green-800";
      case "Under Review":
        return "bg-yellow-100 text-yellow-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Layout title="Proposal Response" subtitle="Manage proposal responses">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-600">View and manage all proposal responses</p>
          </div>
          <Button onClick={() => navigate("/proposal-response/new")}>
            <Plus className="mr-2 h-4 w-4" />
            Add New Response
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Response ID</TableHead>
                <TableHead>RFP Number</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Submitted Date</TableHead>
                <TableHead>Proposed Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockData.map((item) => (
                <TableRow key={item.id} className="cursor-pointer hover:bg-gray-50">
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>{item.rfpNumber}</TableCell>
                  <TableCell>{item.vendor}</TableCell>
                  <TableCell>{item.submittedDate}</TableCell>
                  <TableCell>{item.amount}</TableCell>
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
