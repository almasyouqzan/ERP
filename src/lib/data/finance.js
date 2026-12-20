// Mock data: replace with Supabase queries later.
// Each row is tagged with the business it belongs to; "All businesses" shows every row.
import { revenueTotals, expenseTotals, profitTotals, inventoryValue } from './dashboard.js';

export const stats = [
	{ "label": "Total income", "kind": "money", "values": revenueTotals },
	{ "label": "Total expenses", "kind": "money", "values": expenseTotals },
	{ "label": "Net profit", "kind": "money", "values": profitTotals },
	{ "label": "Pending bills", "kind": "count", "values": { "trading": 10, "retail": 9, "logistics": 5 } },
];

export const columns = ["Date", "Reference", "Account", "Description", "Amount", "Status"];

export const transactions = [
	["trading", ["Nov 28", "TXN-2084", "Sales", "Client payment", "+$4,250", "Posted"]],
	["retail", ["Nov 27", "TXN-2083", "Utilities", "Electricity bill", "-$820", "Posted"]],
	["logistics", ["Nov 26", "TXN-2082", "Payroll", "Monthly payroll", "-$18,400", "Pending"]],
	["trading", ["Nov 25", "TXN-2081", "Sales", "Service invoice", "+$3,900", "Posted"]],
	["retail", ["Nov 24", "TXN-2080", "Supplies", "Office materials", "-$460", "Draft"]],
	["retail", ["Nov 23", "TXN-2079", "Sales", "Product order", "+$2,180", "Posted"]],
	["logistics", ["Nov 22", "TXN-2078", "Utilities", "Internet bill", "-$240", "Pending"]],
];
