// Mock data: replace with Supabase queries later.
// Each row is tagged with the business it belongs to; "All businesses" shows every row.

export const stats = [
	{ "label": "Purchase this month", "kind": "money", "values": { "trading": 20000, "retail": 13800, "logistics": 9000 } },
	{ "label": "Open purchase orders", "kind": "count", "values": { "trading": 8, "retail": 6, "logistics": 4 } },
	{ "label": "Suppliers", "kind": "count", "values": { "trading": 28, "retail": 22, "logistics": 14 } },
	{ "label": "Awaiting approval", "kind": "count", "values": { "trading": 2, "retail": 2, "logistics": 1 } },
];

export const columns = ["PO #", "Supplier", "Order date", "Expected date", "Total", "Status"];

export const orders = [
	["trading", ["PO-3028", "Vertex Supplies", "Nov 28", "Dec 02", "$6,250", "Approved"]],
	["retail", ["PO-3027", "OfficePro", "Nov 27", "Dec 05", "$1,480", "Pending"]],
	["logistics", ["PO-3026", "TechSource", "Nov 26", "Dec 01", "$8,900", "Received"]],
	["retail", ["PO-3025", "Prime Packaging", "Nov 25", "Dec 03", "$2,350", "Draft"]],
];
