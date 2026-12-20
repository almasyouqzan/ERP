// Mock data: replace with Supabase queries later.
// Each row is tagged with the business it belongs to; "All businesses" shows every row.

export const stats = [
	{ "label": "Sales this month", "kind": "money", "values": { "trading": 38000, "retail": 25450, "logistics": 15000 } },
	{ "label": "Open orders", "kind": "count", "values": { "trading": 15, "retail": 12, "logistics": 9 } },
	{ "label": "Unpaid invoices", "kind": "count", "values": { "trading": 6, "retail": 5, "logistics": 3 } },
	{ "label": "New customers", "kind": "count", "values": { "trading": 3, "retail": 3, "logistics": 2 } },
];

export const columns = ["Order #", "Customer", "Order date", "Delivery date", "Total", "Status"];

export const orders = [
	["trading", ["SO-1048", "Northstar Ltd", "Nov 28", "Dec 03", "$4,250", "Confirmed"]],
	["retail", ["SO-1047", "Bluewave Co.", "Nov 27", "Dec 04", "$2,180", "Processing"]],
	["logistics", ["SO-1046", "Urban Goods", "Nov 26", "Nov 30", "$1,560", "Awaiting"]],
	["trading", ["SO-1045", "Summit Works", "Nov 25", "Nov 29", "$3,900", "Delivered"]],
];
