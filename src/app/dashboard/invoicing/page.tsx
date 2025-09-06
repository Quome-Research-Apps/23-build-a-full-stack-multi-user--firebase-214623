"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Calendar as CalendarIcon, Scale } from "lucide-react";
import { DateRange } from "react-day-picker";
import { addDays, format } from "date-fns";
import { cn } from "@/lib/utils";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";

export default function InvoicingPage() {
    const [date, setDate] = useState<DateRange | undefined>({
        from: new Date(2024, 4, 1),
        to: addDays(new Date(2024, 4, 1), 30),
    });
    const [showInvoice, setShowInvoice] = useState(false);

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Generate Invoice</CardTitle>
                    <CardDescription>Select a client and date range to generate a new invoice.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col md:flex-row gap-4 items-end">
                        <div className="grid w-full md:w-1/3 gap-1.5">
                            <Label htmlFor="client">Client</Label>
                            <Select>
                                <SelectTrigger id="client">
                                    <SelectValue placeholder="Select a client" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="stark">Stark Industries</SelectItem>
                                    <SelectItem value="wayne">Wayne Enterprises</SelectItem>
                                    <SelectItem value="cyberdyne">Cyberdyne Systems</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid w-full md:w-1/3 gap-1.5">
                            <Label htmlFor="date">Date range</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                <Button
                                    id="date"
                                    variant={"outline"}
                                    className={cn(
                                    "justify-start text-left font-normal",
                                    !date && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date?.from ? (
                                    date.to ? (
                                        <>
                                        {format(date.from, "LLL dd, y")} -{" "}
                                        {format(date.to, "LLL dd, y")}
                                        </>
                                    ) : (
                                        format(date.from, "LLL dd, y")
                                    )
                                    ) : (
                                    <span>Pick a date</span>
                                    )}
                                </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    initialFocus
                                    mode="range"
                                    defaultMonth={date?.from}
                                    selected={date}
                                    onSelect={setDate}
                                    numberOfMonths={2}
                                />
                                </PopoverContent>
                            </Popover>
                        </div>
                        <Button onClick={() => setShowInvoice(true)}>Generate Invoice</Button>
                    </div>
                </CardContent>
            </Card>

            {showInvoice && (
                 <Card className="w-full max-w-4xl mx-auto p-4 sm:p-8">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Scale className="h-8 w-8 text-primary" />
                                <h1 className="text-2xl font-bold font-headline">LexiTime Legal</h1>
                            </div>
                            <p className="text-muted-foreground">123 Justice Ave, Suite 400</p>
                            <p className="text-muted-foreground">New York, NY 10001</p>
                        </div>
                        <div className="text-right">
                            <h2 className="text-3xl font-bold text-primary">INVOICE</h2>
                            <p className="text-muted-foreground">#INV-00123</p>
                            <p className="text-muted-foreground">Date: May 31, 2024</p>
                        </div>
                    </div>
                    <div className="mb-8">
                        <h3 className="font-semibold mb-2">Bill To:</h3>
                        <p className="font-medium">Stark Industries</p>
                        <p className="text-muted-foreground">Attn: Pepper Potts</p>
                        <p className="text-muted-foreground">1 Stark Tower, New York, NY 10001</p>
                    </div>

                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[120px]">Date</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-right w-[100px]">Hours</TableHead>
                                <TableHead className="text-right w-[120px]">Rate</TableHead>
                                <TableHead className="text-right w-[120px]">Total</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>2024-05-20</TableCell>
                                <TableCell>Drafted merger agreement documents and revisions.</TableCell>
                                <TableCell className="text-right">2.50</TableCell>
                                <TableCell className="text-right">$450.00</TableCell>
                                <TableCell className="text-right">$1,125.00</TableCell>
                            </TableRow>
                             <TableRow>
                                <TableCell>2024-05-18</TableCell>
                                <TableCell>Client call regarding acquisition strategy.</TableCell>
                                <TableCell className="text-right">3.00</TableCell>
                                <TableCell className="text-right">$450.00</TableCell>
                                <TableCell className="text-right">$1,350.00</TableCell>
                            </TableRow>
                             <TableRow>
                                <TableCell>2024-05-15</TableCell>
                                <TableCell>Reviewed due diligence materials.</TableCell>
                                <TableCell className="text-right">6.00</TableCell>
                                <TableCell className="text-right">$450.00</TableCell>
                                <TableCell className="text-right">$2,700.00</TableCell>
                            </TableRow>
                        </TableBody>
                        <TableFooter>
                            <TableRow>
                                <TableCell colSpan={4} className="text-right font-bold">Subtotal</TableCell>
                                <TableCell className="text-right font-bold">$5,175.00</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell colSpan={4} className="text-right">Expenses (Printing)</TableCell>
                                <TableCell className="text-right">$75.50</TableCell>
                            </TableRow>
                            <TableRow className="text-lg">
                                <TableCell colSpan={4} className="text-right font-extrabold text-primary">Total Due</TableCell>
                                <TableCell className="text-right font-extrabold text-primary">$5,250.50</TableCell>
                            </TableRow>
                        </TableFooter>
                    </Table>
                     <Separator className="my-8" />
                     <div>
                        <h4 className="font-semibold mb-2">Payment Details</h4>
                        <p className="text-sm text-muted-foreground">Please make payment within 30 days.</p>
                        <p className="text-sm text-muted-foreground">Bank: First National Law Bank</p>
                        <p className="text-sm text-muted-foreground">Account: 123-456-7890</p>
                     </div>
                 </Card>
            )}
        </div>
    );
}
