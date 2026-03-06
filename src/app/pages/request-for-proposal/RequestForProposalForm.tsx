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
  requirement: string;
  specification: string;
  quantity: string;
  estimatedBudget: string;
}

export default function RequestForProposalForm() {
  const navigate = useNavigate();
  const [items, setItems] = useState<ItemRow[]>([
    { id: "1", requirement: "", specification: "", quantity: "", estimatedBudget: "" },
  ]);

  const addItem = () => {
    const newItem: ItemRow = {
      id: Date.now().toString(),
      requirement: "",
      specification: "",
      quantity: "",
      estimatedBudget: "",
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
    navigate("/request-for-proposal");
  };

  return (
    <Layout title="New Request for Proposal" subtitle="Create a new RFP" backPath="/request-for-proposal">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>RFP Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="rfpNumber">RFP Number</Label>
                <Input id="rfpNumber" placeholder="Auto-generated" disabled />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="date">Issue Date</Label>
                <Input id="date" type="date" defaultValue="2026-03-06" />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="title">RFP Title</Label>
                <Input id="title" placeholder="Enter RFP title" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dueDate">Response Due Date</Label>
                <Input id="dueDate" type="date" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactPerson">Contact Person</Label>
                <Input id="contactPerson" placeholder="Enter contact person" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="Enter email address" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" placeholder="Enter phone number" />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="background">Project Background</Label>
                <Textarea id="background" placeholder="Enter project background" rows={4} />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="objectives">Objectives</Label>
                <Textarea id="objectives" placeholder="Enter project objectives" rows={3} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Requirements & Specifications</CardTitle>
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
                    <TableHead className="w-[250px]">Requirement</TableHead>
                    <TableHead className="w-[350px]">Specification</TableHead>
                    <TableHead className="w-[120px]">Quantity</TableHead>
                    <TableHead className="w-[150px]">Estimated Budget</TableHead>
                    <TableHead className="w-[80px]">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <Input
                          value={item.requirement}
                          onChange={(e) => updateItem(item.id, "requirement", e.target.value)}
                          placeholder="Enter requirement"
                        />
                      </TableCell>
                      <TableCell>
                        <Textarea
                          value={item.specification}
                          onChange={(e) => updateItem(item.id, "specification", e.target.value)}
                          placeholder="Enter specification"
                          rows={2}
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
                          type="number"
                          value={item.estimatedBudget}
                          onChange={(e) => updateItem(item.id, "estimatedBudget", e.target.value)}
                          placeholder="0.00"
                          min="0"
                          step="0.01"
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
          <Button variant="outline" onClick={() => navigate("/request-for-proposal")}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save RFP
          </Button>
        </div>
      </div>
    </Layout>
  );
}
