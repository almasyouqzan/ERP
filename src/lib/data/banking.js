// Mock data: replace with Supabase queries later.
// Each row is tagged with the business it belongs to; "All businesses" shows every row.

export const stats = [
	{ "label": "Bank balance", "kind": "money", "values": { "trading": 60000, "retail": 40850, "logistics": 24000 } },
	{ "label": "Cash balance", "kind": "money", "values": { "trading": 8000, "retail": 6420, "logistics": 4000 } },
	{ "label": "Unreconciled", "kind": "count", "values": { "trading": 5, "retail": 4, "logistics": 3 } },
	{ "label": "Transfers this month", "kind": "count", "values": { "trading": 16, "retail": 14, "logistics": 8 } },
];

export const columns = ["Account", "Bank", "Account type", "Available balance", "Last reconciled", "Status"];

export const accounts = [
	["trading", ["•••• 4821", "Crescent Bank", "Business checking", "$82,400", "Nov 28", "Active"]],
	["retail", ["•••• 1920", "National Bank", "Savings", "$42,450", "Nov 27", "Active"]],
	["logistics", ["•••• 7712", "Metro Bank", "Payroll", "$18,420", "Nov 25", "Review"]],
];
