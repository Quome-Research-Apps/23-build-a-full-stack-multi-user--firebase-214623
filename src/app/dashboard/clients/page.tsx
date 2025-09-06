import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const clients = [
  { name: "Stark Industries", contact: "Pepper Potts", email: "pepper@stark.com", phone: "212-555-1234", status: "Active" },
  { name: "Wayne Enterprises", contact: "Lucius Fox", email: "lucius@wayne.com", phone: "212-555-5678", status: "Active" },
  { name: "Cyberdyne Systems", contact: "Miles Dyson", email: "miles@cyberdyne.com", phone: "310-555-8765", status: "Inactive" },
  { name: "Ollivanders Wand Shop", contact: "Garrick Ollivander", email: "garrick@ollivanders.co.uk", phone: "+44 20 7123 4567", status: "Active" },
  { name: "Gekko & Co.", contact: "Gordon Gekko", email: "gordon@gekko.com", phone: "212-555-4321", status: "Prospect" },
];

export default function ClientsPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Clients</CardTitle>
                    <CardDescription>Manage your clients and their contact information.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Client
                </Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Client Name</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="hidden md:table-cell">Contact Person</TableHead>
                            <TableHead className="hidden md:table-cell">Email</TableHead>
                            <TableHead className="hidden lg:table-cell">Phone</TableHead>
                            <TableHead>
                                <span className="sr-only">Actions</span>
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {clients.map((client) => (
                            <TableRow key={client.name}>
                                <TableCell className="font-medium">{client.name}</TableCell>
                                <TableCell>
                                    <Badge variant={client.status === 'Active' ? 'default' : client.status === 'Prospect' ? 'secondary' : 'outline'}>{client.status}</Badge>
                                </TableCell>
                                <TableCell className="hidden md:table-cell">{client.contact}</TableCell>
                                <TableCell className="hidden md:table-cell">{client.email}</TableCell>
                                <TableCell className="hidden lg:table-cell">{client.phone}</TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button aria-haspopup="true" size="icon" variant="ghost">
                                                <MoreHorizontal className="h-4 w-4" />
                                                <span className="sr-only">Toggle menu</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem>Edit</DropdownMenuItem>
                                            <DropdownMenuItem>View cases</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
