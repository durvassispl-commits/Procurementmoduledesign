import { useState } from "react";
import { useNavigate } from "react-router";
import Layout from "../../components/Layout";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Plus, Trash2, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";

interface ItemRow {
  id: string;
  itemName: string;
  description: string;
  quantity: string;
  requiredDate: string;
}

export default function RequestForQuotationForm() {
  const navigate = useNavigate();
  const [items, setItems] = useState<ItemRow[]>([
    { id: "1", itemName: "", description: "", quantity: "", requiredDate: "" },
  ]);

  const addItem = () => {
    const newItem: ItemRow = {
      id: Date.now().toString(),
      itemName: "",
      description: "",
      quantity: "",
      requiredDate: "",
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof ItemRow, value: string) => {
    setItems(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const handleSave = () => {
    navigate("/request-for-quotation");
  };

  return (
    <Layout title="New Request for Quotation" subtitle="Create a new RFQ" backPath="/request-for-quotation">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>RFQ Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="rfqNumber">RFQ Number</Label>
                <Input id="rfqNumber" placeholder="Auto-generated" disabled />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="date">Issue Date</Label>
                <Input id="date" type="date" defaultValue="2026-03-06" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vendorName">Vendor Name</Label>
                <Input id="vendorName" placeholder="Enter vendor name" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vendorEmail">Vendor Email</Label>
                <Input id="vendorEmail" type="email" placeholder="Enter vendor email" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vendorPhone">Vendor Phone</Label>
                <Input id="vendorPhone" type="tel" placeholder="Enter vendor phone" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dueDate">Response Due Date</Label>
                <Input id="dueDate" type="date" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="deliveryLocation">Delivery Location</Label>
                <Input id="deliveryLocation" placeholder="Enter delivery location" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="paymentTerms">Payment Terms</Label>
                <Input id="paymentTerms" placeholder="Enter payment terms" />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea id="notes" placeholder="Enter any additional notes or requirements" rows={3} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Items</CardTitle>
              <Button onClick={addItem} size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Add Item
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[200px]">Item Name</TableHead>
                    <TableHead className="w-[350px]">Description</TableHead>
                    <TableHead className="w-[120px]">Quantity</TableHead>
                    <TableHead className="w-[150px]">Required Date</TableHead>
                    <TableHead className="w-[80px]">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <Input
                          value={item.itemName}
                          onChange={(e) => updateItem(item.id, "itemName", e.target.value)}
                          placeholder="Enter item name"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          value={item.description}
                          onChange={(e) => updateItem(item.id, "description", e.target.value)}
                          placeholder="Enter description"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItem(item.id, "quantity", e.target.value)}
                          placeholder="0"
                          min="0"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="date"
                          value={item.requiredDate}
                          onChange={(e) => updateItem(item.id, "requiredDate", e.target.value)}
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.id)}
                          disabled={items.length === 1}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={() => navigate("/request-for-quotation")}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save RFQ
          </Button>
        </div>
      </div>
    </Layout>
  );
}
