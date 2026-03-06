import { useNavigate } from "react-router";
import Layout from "../../components/Layout";
import { Button } from "../../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";
import { Plus } from "lucide-react";

export default function PurchaseInvoiceList() {
  const navigate = useNavigate();

  const mockData = [
    {
      id: "INV-001",
      poNumber: "PO-001",
      invoiceDate: "2026-03-20",
      vendor: "Tech Solutions Inc.",
      amount: "$8,750.00",
      dueDate: "2026-04-19",
      status: "Pending Payment",
    },
    {
      id: "INV-002",
      poNumber: "PO-002",
      invoiceDate: "2026-03-15",
      vendor: "Office Supplies Co.",
      amount: "$2,340.00",
      dueDate: "2026-04-14",
      status: "Paid",
    },
    {
      id: "INV-003",
      poNumber: "PO-003",
      invoiceDate: "2026-03-25",
      vendor: "Industrial Equipment Ltd.",
      amount: "$15,600.00",
      dueDate: "2026-04-24",
      status: "Under Review",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-800";
      case "Pending Payment":
        return "bg-yellow-100 text-yellow-800";
      case "Under Review":
        return "bg-blue-100 text-blue-800";
      case "Overdue":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Layout title="Purchase Invoice" subtitle="Manage purchase invoices">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-600">View and manage all purchase invoices</p>
          </div>
          <Button onClick={() => navigate("/purchase-invoice/new")}>
            <Plus className="mr-2 h-4 w-4" />
            Add New Invoice
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice Number</TableHead>
                <TableHead>PO Number</TableHead>
                <TableHead>Invoice Date</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockData.map((item) => (
                <TableRow key={item.id} className="cursor-pointer hover:bg-gray-50">
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>{item.poNumber}</TableCell>
                  <TableCell>{item.invoiceDate}</TableCell>
                  <TableCell>{item.vendor}</TableCell>
                  <TableCell>{item.amount}</TableCell>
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
