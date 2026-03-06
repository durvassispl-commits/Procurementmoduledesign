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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";

interface ItemRow {
  id: string;
  itemName: string;
  orderedQty: string;
  receivedQty: string;
  condition: string;
  remarks: string;
}

export default function GoodReceivedForm() {
  const navigate = useNavigate();
  const [items, setItems] = useState<ItemRow[]>([
    { id: "1", itemName: "", orderedQty: "", receivedQty: "", condition: "", remarks: "" },
  ]);

  const addItem = () => {
    const newItem: ItemRow = {
      id: Date.now().toString(),
      itemName: "",
      orderedQty: "",
      receivedQty: "",
      condition: "",
      remarks: "",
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
    navigate("/good-received");
  };

  return (
    <Layout title="New Goods Received Note" subtitle="Record goods received" backPath="/good-received">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>GRN Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="grnNumber">GRN Number</Label>
                <Input id="grnNumber" placeholder="Auto-generated" disabled />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="poNumber">PO Number</Label>
                <Select>
                  <SelectTrigger id="poNumber">
                    <SelectValue placeholder="Select PO" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="po-001">PO-001 - Tech Solutions Inc.</SelectItem>
                    <SelectItem value="po-002">PO-002 - Office Supplies Co.</SelectItem>
                    <SelectItem value="po-003">PO-003 - Industrial Equipment Ltd.</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="receivedDate">Received Date</Label>
                <Input id="receivedDate" type="date" defaultValue="2026-03-06" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="receivedTime">Received Time</Label>
                <Input id="receivedTime" type="time" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vendorName">Vendor Name</Label>
                <Input id="vendorName" placeholder="Enter vendor name" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="deliveryNote">Delivery Note Number</Label>
                <Input id="deliveryNote" placeholder="Enter delivery note number" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="receivedBy">Received By</Label>
                <Input id="receivedBy" placeholder="Enter receiver name" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="inspectedBy">Inspected By</Label>
                <Input id="inspectedBy" placeholder="Enter inspector name" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="warehouse">Warehouse/Location</Label>
                <Input id="warehouse" placeholder="Enter warehouse location" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="carrierName">Carrier Name</Label>
                <Input id="carrierName" placeholder="Enter carrier name" />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="generalRemarks">General Remarks</Label>
                <Textarea id="generalRemarks" placeholder="Enter any general remarks" rows={3} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Received Items</CardTitle>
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
                    <TableHead className="w-[120px]">Ordered Qty</TableHead>
                    <TableHead className="w-[120px]">Received Qty</TableHead>
                    <TableHead className="w-[150px]">Condition</TableHead>
                    <TableHead className="w-[250px]">Remarks</TableHead>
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
                          type="number"
                          value={item.orderedQty}
                          onChange={(e) => updateItem(item.id, "orderedQty", e.target.value)}
                          placeholder="0"
                          min="0"
                          step="1"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={item.receivedQty}
                          onChange={(e) => updateItem(item.id, "receivedQty", e.target.value)}
                          placeholder="0"
                          min="0"
                          step="1"
                        />
                      </TableCell>
                      <TableCell>
                        <Select value={item.condition} onValueChange={(value) => updateItem(item.id, "condition", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="good">Good</SelectItem>
                            <SelectItem value="damaged">Damaged</SelectItem>
                            <SelectItem value="partial">Partial Damage</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Input
                          value={item.remarks}
                          onChange={(e) => updateItem(item.id, "remarks", e.target.value)}
                          placeholder="Enter remarks"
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
          <Button variant="outline" onClick={() => navigate("/good-received")}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save GRN
          </Button>
        </div>
      </div>
    </Layout>
  );
}
