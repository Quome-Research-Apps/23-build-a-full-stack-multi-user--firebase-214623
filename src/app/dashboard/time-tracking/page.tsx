import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const timeEntries = [
  { date: "2024-05-20", user: "Olivia Martin", client: "Stark Industries", hours: 2.5, description: "Drafted merger agreement.", billable: true },
  { date: "2024-05-20", user: "William Kim", client: "Ollivanders", hours: 4.0, description: "Researched prior art for IP case.", billable: true },
  { date: "2024-05-19", user: "Jackson Lee", client: "Internal", hours: 1.0, description: "Firm-wide training session.", billable: false },
  { date: "2024-05-18", user: "Olivia Martin", client: "Wayne Enterprises", hours: 3.0, description: "Client call regarding acquisition.", billable: true },
  { date: "2024-05-17", user: "Sofia Davis", client: "Gekko & Co.", hours: 5.5, description: "Prepared for deposition.", billable: true },
];


export default function TimeTrackingPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Time Tracking</CardTitle>
                    <CardDescription>Log and manage your billable hours.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Log Time
                </Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="hidden sm:table-cell">Date</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead>Client/Case</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Hours</TableHead>
                            <TableHead className="text-center hidden sm:table-cell">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {timeEntries.map((entry, index) => (
                            <TableRow key={index}>
                                <TableCell className="hidden sm:table-cell">{entry.date}</TableCell>
                                <TableCell>{entry.user}</TableCell>
                                <TableCell className="font-medium">{entry.client}</TableCell>
                                <TableCell className="hidden md:table-cell">{entry.description}</TableCell>
                                <TableCell className="text-right">{entry.hours.toFixed(2)}</TableCell>
                                <TableCell className="text-center hidden sm:table-cell">
                                    <Badge variant={entry.billable ? "default" : "secondary"}>
                                        {entry.billable ? "Billable" : "Non-Billable"}
                                    </Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
