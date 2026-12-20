// Mock data: replace with Supabase queries later.
// Each row is tagged with the business it belongs to; "All businesses" shows every row.

export const stats = [
	{ "label": "Active projects", "kind": "count", "values": { "trading": 4, "retail": 3, "logistics": 2 } },
	{ "label": "Tasks in progress", "kind": "count", "values": { "trading": 18, "retail": 14, "logistics": 10 } },
	{ "label": "Completed tasks", "kind": "count", "values": { "trading": 56, "retail": 43, "logistics": 29 } },
	{ "label": "Budget used", "kind": "percent", "values": { "trading": 72, "retail": 66, "logistics": 66 } },
];

export const columns = ["Project", "Project manager", "Start date", "Due date", "Budget used", "Status"];

export const projects = [
	["trading", ["ERP rollout", "A. Morgan", "Oct 01", "Dec 15", "72%", "On track"]],
	["logistics", ["Warehouse upgrade", "S. Khan", "Sep 12", "Jan 20", "54%", "On track"]],
	["retail", ["Website refresh", "M. Ali", "Nov 01", "Dec 10", "86%", "At risk"]],
	["trading", ["New product line", "J. Ahmed", "Aug 15", "Feb 01", "32%", "Planning"]],
];
