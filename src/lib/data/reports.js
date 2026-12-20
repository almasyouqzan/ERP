// Mock data: replace with Supabase queries later.
// Each row is tagged with the business it belongs to; "All businesses" shows every row.

export const stats = [
	{ "label": "Saved reports", "kind": "count", "values": { "trading": 10, "retail": 8, "logistics": 6 } },
	{ "label": "Scheduled reports", "kind": "count", "values": { "trading": 3, "retail": 3, "logistics": 2 } },
	{ "label": "Exports this month", "kind": "count", "values": { "trading": 20, "retail": 16, "logistics": 10 } },
	{ "label": "Last refresh", "kind": "text", "values": { "trading": "10:42 AM", "retail": "10:40 AM", "logistics": "10:38 AM" }, "all": "10:42 AM" },
];

export const columns = ["Report name", "Category", "Owner", "Last generated", "Format", "Availability"];

export const reports = [
	["trading", ["Income statement", "Finance", "Finance team", "Nov 30, 10:30", "PDF", "Ready"]],
	["retail", ["Stock valuation", "Inventory", "Operations", "Nov 30, 09:15", "XLSX", "Ready"]],
	["trading", ["Sales by customer", "Sales", "Sales team", "Nov 29, 17:40", "PDF", "Ready"]],
	["logistics", ["Attendance summary", "HR", "HR team", "Nov 29, 16:00", "XLSX", "Scheduled"]],
];
