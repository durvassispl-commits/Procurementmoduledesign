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
  description: string;
  quantity: string;
  unitPrice: string;
  total: string;
}

export default function PurchaseOrderForm() {
  const navigate = useNavigate();
  const [items, setItems] = useState<ItemRow[]>([
    { id: "1", itemName: "", description: "", quantity: "", unitPrice: "", total: "0.00" },
  ]);

  const addItem = () => {
    const newItem: ItemRow = {
      id: Date.now().toString(),
      itemName: "",
      description: "",
      quantity: "",
      unitPrice: "",
      total: "0.00",
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof ItemRow, value: string) => {
    setItems(items.map((item) => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        
        if (field === "quantity" || field === "unitPrice") {
          const qty = parseFloat(field === "quantity" ? value : item.quantity) || 0;
          const price = parseFloat(field === "unitPrice" ? value : item.unitPrice) || 0;
          updated.total = (qty * price).toFixed(2);
        }
        
        return updated;
      }
      return item;
    }));
  };

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + parseFloat(item.total || "0"), 0).toFixed(2);
  };

  const calculateTax = () => {
    const subtotal = parseFloat(calculateSubtotal());
    return (subtotal * 0.1).toFixed(2);
  };

  const calculateGrandTotal = () => {
    const subtotal = parseFloat(calculateSubtotal());
    const tax = parseFloat(calculateTax());
    return (subtotal + tax).toFixed(2);
  };

  const handleSave = () => {
    navigate("/purchase-order");
  };

  return (
    <Layout title="New Purchase Order" subtitle="Create a new purchase order" backPath="/purchase-order">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Purchase Order Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="poNumber">PO Number</Label>
                <Input id="poNumber" placeholder="Auto-generated" disabled />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="date">PO Date</Label>
                <Input id="date" type="date" defaultValue="2026-03-06" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vendorName">Vendor Name</Label>
                <Input id="vendorName" placeholder="Enter vendor name" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vendorAddress">Vendor Address</Label>
                <Input id="vendorAddress" placeholder="Enter vendor address" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vendorContact">Vendor Contact</Label>
                <Input id="vendorContact" placeholder="Enter contact person" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vendorPhone">Vendor Phone</Label>
                <Input id="vendorPhone" type="tel" placeholder="Enter phone number" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="deliveryDate">Expected Delivery Date</Label>
                <Input id="deliveryDate" type="date" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="deliveryLocation">Delivery Location</Label>
                <Input id="deliveryLocation" placeholder="Enter delivery location" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="paymentTerms">Payment Terms</Label>
                <Select>
                  <SelectTrigger id="paymentTerms">
                    <SelectValue placeholder="Select payment terms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="net15">Net 15</SelectItem>
                    <SelectItem value="net30">Net 30</SelectItem>
                    <SelectItem value="net45">Net 45</SelectItem>
                    <SelectItem value="net60">Net 60</SelectItem>
                    <SelectItem value="advance">Advance Payment</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="shippingMethod">Shipping Method</Label>
                <Input id="shippingMethod" placeholder="Enter shipping method" />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="specialInstructions">Special Instructions</Label>
                <Textarea id="specialInstructions" placeholder="Enter any special instructions" rows={3} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Order Items</CardTitle>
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
                    <TableHead className="w-[300px]">Description</TableHead>
                    <TableHead className="w-[120px]">Quantity</TableHead>
                    <TableHead className="w-[120px]">Unit Price</TableHead>
                    <TableHead className="w-[120px]">Total</TableHead>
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
                          step="1"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={item.unitPrice}
                          onChange={(e) => updateItem(item.id, "unitPrice", e.target.value)}
                          placeholder="0.00"
                          min="0"
                          step="0.01"
                        />
                      </TableCell>
                      <TableCell>
                        <Input value={item.total} disabled className="bg-gray-50" />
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

            <div className="flex justify-end mt-4">
              <div className="w-80 space-y-2">
                <div className="flex justify-between items-center py-2">
                  <span>Subtotal:</span>
                  <span>${calculateSubtotal()}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span>Tax (10%):</span>
                  <span>${calculateTax()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-t-2 border-gray-300">
                  <span className="font-semibold">Grand Total:</span>
                  <span className="text-xl font-bold">${calculateGrandTotal()}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={() => navigate("/purchase-order")}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Purchase Order
          </Button>
        </div>
      </div>
    </Layout>
  );
}
