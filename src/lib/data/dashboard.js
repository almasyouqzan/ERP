// Mock data: replace with Supabase queries later.
// Each business has its own figures; "All businesses" adds them up.
import { businesses } from './businesses.js';

const ids = businesses.map((b) => b.id);
const total = (list) => list.reduce((a, b) => a + b, 0);
const fromEach = (fn) => Object.fromEntries(ids.map((id) => [id, fn(id)]));

export const revenueTotals = { trading: 120000, retail: 81360, logistics: 47200 };
export const inventoryValue = { trading: 45000, retail: 34800, logistics: 15000 };

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
export const revenueSeries = {
	trading: [10, 19, 15, 29, 24, 36, 31, 44],
	retail: [7, 13, 10, 20, 16, 24, 22, 30],
	logistics: [3, 7, 6, 11, 10, 14, 12, 17]
};

export const expenseCategories = [
	{ label: 'Payroll', color: '#3b74d6' },
	{ label: 'Operations', color: '#f47721' },
	{ label: 'Supplies', color: '#2ba894' },
	{ label: 'Other', color: '#8661d1' }
];
// Amounts in the same order as expenseCategories
export const expenseSeries = {
	trading: [18000, 10000, 8000, 4000],
	retail: [12800, 7200, 5600, 2820],
	logistics: [8100, 4400, 3800, 1700]
};

// Calculated from the figures above so they always agree
export const expenseTotals = fromEach((id) => total(expenseSeries[id]));
export const profitTotals = fromEach((id) => revenueTotals[id] - expenseTotals[id]);

export const stats = [
	{ label: 'Total Revenue', kind: 'money', values: revenueTotals, change: '↑ +12.5%', color: '#169b72' },
	{ label: 'Total Expenses', kind: 'money', values: expenseTotals, change: '↑ +8.2%', color: '#f47721' },
	{ label: 'Net Profit', kind: 'money', values: profitTotals, change: '↑ +15.3%', color: '#169b72' },
	{ label: 'Inventory Value', kind: 'money', values: inventoryValue, change: '↑ +7.1%', color: '#3b74d6' },
	{ label: 'Accounts Receivable', kind: 'money', values: { trading: 15000, retail: 10650, logistics: 7000 }, change: '↑ +9.4%', color: '#8661d1' },
	{ label: 'Accounts Payable', kind: 'money', values: { trading: 8000, retail: 6420, logistics: 4000 }, change: '↓ -3.6%', color: '#dc4c4c' }
];

export const activity = [
	['trading', { text: 'Invoice #INV-2048 created', time: '2 min ago', color: '#3b74d6' }],
	['logistics', { text: 'Purchase order approved', time: '18 min ago', color: '#f47721' }],
	['retail', { text: 'Stock level updated', time: '1 hr ago', color: '#2ba894' }],
	['trading', { text: 'Payment received', time: '3 hrs ago', color: '#8661d1' }],
	['retail', { text: 'New employee added', time: '5 hrs ago', color: '#e9a11a' }]
];

export const invoices = [
	['trading', ['INV-2048', 'Northstar Ltd', 'Nov 28', '$4,250', 'Paid']],
	['retail', ['INV-2047', 'Bluewave Co.', 'Nov 27', '$2,180', 'Pending']],
	['logistics', ['INV-2046', 'Urban Goods', 'Nov 26', '$1,560', 'Overdue']],
	['trading', ['INV-2045', 'Summit Works', 'Nov 25', '$3,900', 'Paid']]
];

export const inventory = [
	['trading', ['ITM-001', 'Laptop 14-inch', 520, 100, 'In stock']],
	['retail', ['ITM-002', 'Office chair', 320, 100, 'In stock']],
	['retail', ['ITM-003', 'Printer toner', 150, 50, 'Low stock']],
	['logistics', ['ITM-004', 'USB-C hub', 80, 90, 'Reorder']]
];
