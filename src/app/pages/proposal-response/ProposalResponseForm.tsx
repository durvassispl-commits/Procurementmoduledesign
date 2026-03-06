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
  deliverable: string;
  description: string;
  timeline: string;
  cost: string;
}

export default function ProposalResponseForm() {
  const navigate = useNavigate();
  const [items, setItems] = useState<ItemRow[]>([
    { id: "1", deliverable: "", description: "", timeline: "", cost: "" },
  ]);

  const addItem = () => {
    const newItem: ItemRow = {
      id: Date.now().toString(),
      deliverable: "",
      description: "",
      timeline: "",
      cost: "",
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

  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + parseFloat(item.cost || "0"), 0).toFixed(2);
  };

  const handleSave = () => {
    navigate("/proposal-response");
  };

  return (
    <Layout title="New Proposal Response" subtitle="Submit a proposal response" backPath="/proposal-response">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Response Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="responseId">Response ID</Label>
                <Input id="responseId" placeholder="Auto-generated" disabled />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="rfpNumber">RFP Number</Label>
                <Select>
                  <SelectTrigger id="rfpNumber">
                    <SelectValue placeholder="Select RFP" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rfp-001">RFP-001 - IT Infrastructure Upgrade</SelectItem>
                    <SelectItem value="rfp-002">RFP-002 - Marketing Campaign Services</SelectItem>
                    <SelectItem value="rfp-003">RFP-003 - Office Renovation Project</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="vendorName">Vendor Name</Label>
                <Input id="vendorName" placeholder="Enter vendor name" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="submittedDate">Submitted Date</Label>
                <Input id="submittedDate" type="date" defaultValue="2026-03-06" />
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

              <div className="space-y-2">
                <Label htmlFor="validUntil">Proposal Valid Until</Label>
                <Input id="validUntil" type="date" />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="executive">Executive Summary</Label>
                <Textarea id="executive" placeholder="Enter executive summary" rows={4} />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="methodology">Methodology & Approach</Label>
                <Textarea id="methodology" placeholder="Describe your methodology and approach" rows={4} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Deliverables & Pricing</CardTitle>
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
                    <TableHead className="w-[200px]">Deliverable</TableHead>
                    <TableHead className="w-[350px]">Description</TableHead>
                    <TableHead className="w-[150px]">Timeline</TableHead>
                    <TableHead className="w-[120px]">Cost</TableHead>
                    <TableHead className="w-[80px]">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <Input
                          value={item.deliverable}
                          onChange={(e) => updateItem(item.id, "deliverable", e.target.value)}
                          placeholder="Enter deliverable"
                        />
                      </TableCell>
                      <TableCell>
                        <Textarea
                          value={item.description}
                          onChange={(e) => updateItem(item.id, "description", e.target.value)}
                          placeholder="Enter description"
                          rows={2}
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          value={item.timeline}
                          onChange={(e) => updateItem(item.id, "timeline", e.target.value)}
                          placeholder="e.g., 2 weeks"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={item.cost}
                          onChange={(e) => updateItem(item.id, "cost", e.target.value)}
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

            <div className="flex justify-end mt-4">
              <div className="w-80 space-y-2">
                <div className="flex justify-between items-center py-2 border-t-2 border-gray-300">
                  <span className="font-semibold">Total Proposed Amount:</span>
                  <span className="text-xl font-bold">${calculateTotal()}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={() => navigate("/proposal-response")}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Response
          </Button>
        </div>
      </div>
    </Layout>
  );
}
