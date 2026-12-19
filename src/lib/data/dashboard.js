// Mock data: replace with Supabase queries later
export const stats = [
	{ label: 'Total Revenue', value: '$248,560', change: '↑ +12.5%', color: '#169b72' },
	{ label: 'Total Expenses', value: '$86,420', change: '↑ +8.2%', color: '#f47721' },
	{ label: 'Net Profit', value: '$162,140', change: '↑ +15.3%', color: '#169b72' },
	{ label: 'Inventory Value', value: '$94,800', change: '↑ +7.1%', color: '#3b74d6' },
	{ label: 'Accounts Receivable', value: '$32,650', change: '↑ +9.4%', color: '#8661d1' },
	{ label: 'Accounts Payable', value: '$18,420', change: '↓ -3.6%', color: '#dc4c4c' }
];

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
export const revenue = [20, 39, 31, 60, 50, 74, 65, 91]; // relative heights, 0-100

export const expenses = [
	{ label: 'Payroll', percent: 45, color: '#3b74d6' },
	{ label: 'Operations', percent: 25, color: '#f47721' },
	{ label: 'Supplies', percent: 20, color: '#2ba894' },
	{ label: 'Other', percent: 10, color: '#8661d1' }
];

export const activity = [
	{ text: 'Invoice #INV-2048 created', time: '2 min ago', color: '#3b74d6' },
	{ text: 'Purchase order approved', time: '18 min ago', color: '#f47721' },
	{ text: 'Stock level updated', time: '1 hr ago', color: '#2ba894' },
	{ text: 'Payment received', time: '3 hrs ago', color: '#8661d1' },
	{ text: 'New employee added', time: '5 hrs ago', color: '#e9a11a' }
];

export const invoices = [
	['INV-2048', 'Northstar Ltd', 'Nov 28', '$4,250', 'Paid'],
	['INV-2047', 'Bluewave Co.', 'Nov 27', '$2,180', 'Pending'],
	['INV-2046', 'Urban Goods', 'Nov 26', '$1,560', 'Overdue'],
	['INV-2045', 'Summit Works', 'Nov 25', '$3,900', 'Paid']
];

export const inventory = [
	['ITM-001', 'Laptop 14-inch', 520, 100, 'In stock'],
	['ITM-002', 'Office chair', 320, 100, 'In stock'],
	['ITM-003', 'Printer toner', 150, 50, 'Low stock'],
	['ITM-004', 'USB-C hub', 80, 90, 'Reorder']
];
