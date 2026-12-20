// Mock data: replace with Supabase queries later.
// Each row is tagged with the business it belongs to; "All businesses" shows every row.
import { revenueTotals, expenseTotals, profitTotals, inventoryValue } from './dashboard.js';

export const stats = [
	{ "label": "Total SKUs", "kind": "count", "values": { "trading": 600, "retail": 420, "logistics": 264 } },
	{ "label": "Stock value", "kind": "money", "values": inventoryValue },
	{ "label": "Low-stock items", "kind": "count", "values": { "trading": 7, "retail": 6, "logistics": 4 } },
	{ "label": "Out of stock", "kind": "count", "values": { "trading": 1, "retail": 2, "logistics": 1 } },
];

export const columns = ["Item code", "Item name", "Category", "On hand", "Reorder level", "Status"];

export const items = [
	["trading", ["ITM-001", "Laptop 14-inch", "Electronics", 520, 100, "In stock"]],
	["retail", ["ITM-002", "Office chair", "Furniture", 320, 100, "In stock"]],
	["retail", ["ITM-003", "Printer toner", "Supplies", 45, 50, "Low stock"]],
	["trading", ["ITM-004", "USB-C hub", "Electronics", 12, 30, "Reorder"]],
	["logistics", ["ITM-005", "A4 paper box", "Supplies", 0, 20, "Out of stock"]],
];
