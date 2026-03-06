import { useNavigate } from "react-router";
import Layout from "../../components/Layout";
import { Button } from "../../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";
import { Plus } from "lucide-react";

export default function RequestForProposalList() {
  const navigate = useNavigate();

  const mockData = [
    {
      id: "RFP-001",
      date: "2026-03-02",
      title: "IT Infrastructure Upgrade",
      vendor: "Multiple Vendors",
      dueDate: "2026-03-20",
      status: "Open",
    },
    {
      id: "RFP-002",
      date: "2026-03-04",
      title: "Marketing Campaign Services",
      vendor: "Multiple Vendors",
      dueDate: "2026-03-18",
      status: "Open",
    },
    {
      id: "RFP-003",
      date: "2026-02-28",
      title: "Office Renovation Project",
      vendor: "Multiple Vendors",
      dueDate: "2026-03-15",
      status: "Closed",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "bg-green-100 text-green-800";
      case "Closed":
        return "bg-gray-100 text-gray-800";
      case "Under Review":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Layout title="Request for Proposal" subtitle="Manage requests for proposals">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-600">View and manage all requests for proposals</p>
          </div>
          <Button onClick={() => navigate("/request-for-proposal/new")}>
            <Plus className="mr-2 h-4 w-4" />
            Add New RFP
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>RFP Number</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockData.map((item) => (
                <TableRow key={item.id} className="cursor-pointer hover:bg-gray-50">
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.title}</TableCell>
                  <TableCell>{item.vendor}</TableCell>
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
