// Mock data: replace with Supabase queries later.
// Each row is tagged with the business it belongs to; "All businesses" shows every row.

export const stats = [
	{ "label": "Revenue growth", "kind": "growth", "values": { "trading": 13.1, "retail": 12.4, "logistics": 11.9 } },
	{ "label": "Gross margin", "kind": "percent", "values": { "trading": 44.0, "retail": 42.5, "logistics": 41.9 } },
	{ "label": "Order fulfillment", "kind": "percent", "values": { "trading": 97.0, "retail": 96.4, "logistics": 95.8 } },
	{ "label": "Customer retention", "kind": "percent", "values": { "trading": 89.0, "retail": 88.1, "logistics": 87.2 } },
];

export const columns = ["KPI", "Current period", "Previous period", "Change", "Target", "Performance"];

// Written out per view: 'all' is the combined picture
export const indicators = {
	all: [
		["Revenue", "$248,560", "$220,900", "+12.5%", "$240,000", "Above target"],
		["Gross margin", "42.8%", "40.2%", "+2.6 pts", "45%", "On track"],
		["Fulfillment", "96.4%", "94.1%", "+2.3 pts", "98%", "On track"],
		["Retention", "88.1%", "89.0%", "-0.9 pts", "90%", "Needs review"],
	],
	trading: [
		["Revenue", "$120,000", "$106,100", "+13.1%", "$115,000", "Above target"],
		["Gross margin", "44.0%", "41.2%", "+2.8 pts", "45%", "On track"],
		["Fulfillment", "97.0%", "94.5%", "+2.5 pts", "98%", "On track"],
		["Retention", "89.0%", "89.4%", "-0.4 pts", "90%", "Needs review"],
	],
	retail: [
		["Revenue", "$81,360", "$72,400", "+12.4%", "$78,000", "Above target"],
		["Gross margin", "42.5%", "40.0%", "+2.5 pts", "45%", "On track"],
		["Fulfillment", "96.4%", "94.0%", "+2.4 pts", "98%", "On track"],
		["Retention", "88.1%", "88.9%", "-0.8 pts", "90%", "Needs review"],
	],
	logistics: [
		["Revenue", "$47,200", "$42,200", "+11.9%", "$47,000", "Above target"],
		["Gross margin", "41.9%", "39.5%", "+2.4 pts", "45%", "On track"],
		["Fulfillment", "95.8%", "93.7%", "+2.1 pts", "98%", "On track"],
		["Retention", "87.2%", "88.6%", "-1.4 pts", "90%", "Needs review"],
	],
};
