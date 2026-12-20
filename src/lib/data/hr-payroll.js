// Mock data: replace with Supabase queries later.
// Each row is tagged with the business it belongs to; "All businesses" shows every row.

export const stats = [
	{ "label": "Employees", "kind": "count", "values": { "trading": 80, "retail": 60, "logistics": 46 } },
	{ "label": "Present today", "kind": "count", "values": { "trading": 75, "retail": 55, "logistics": 42 } },
	{ "label": "On leave", "kind": "count", "values": { "trading": 3, "retail": 3, "logistics": 2 } },
	{ "label": "Payroll due", "kind": "text", "values": { "trading": "Dec 01", "retail": "Dec 03", "logistics": "Dec 05" }, "all": "Dec 01" },
];

export const columns = ["Employee ID", "Employee name", "Department", "Designation", "Work location", "Status"];

export const employees = [
	["trading", ["EMP-0104", "Ayesha Khan", "Finance", "Accountant", "Head office", "Active"]],
	["retail", ["EMP-0105", "Omar Malik", "Sales", "Sales executive", "Head office", "Active"]],
	["logistics", ["EMP-0106", "Sara Ahmed", "HR", "HR officer", "Remote", "On leave"]],
	["logistics", ["EMP-0107", "Bilal Shah", "Operations", "Supervisor", "Warehouse", "Active"]],
];
