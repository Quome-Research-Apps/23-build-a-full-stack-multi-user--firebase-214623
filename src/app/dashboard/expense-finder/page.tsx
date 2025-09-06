import { ExpenseFinder } from "@/components/expense-finder";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ExpenseFinderPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>AI Expense Finder</CardTitle>
                <CardDescription>
                    Upload a receipt or bank statement to automatically identify billable expenses.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ExpenseFinder />
            </CardContent>
        </Card>
    );
}
