// Mock data: replace with Supabase queries later
export const stats = [
	{ label: 'Total SKUs', value: '1,284' },
	{ label: 'Stock value', value: '$94,800' },
	{ label: 'Low-stock items', value: '17' },
	{ label: 'Out of stock', value: '4' }
];

export const columns = ['Item code', 'Item name', 'Category', 'On hand', 'Reorder level', 'Status'];

export const items = [
	['ITM-001', 'Laptop 14-inch', 'Electronics', 520, 100, 'In stock'],
	['ITM-002', 'Office chair', 'Furniture', 320, 100, 'In stock'],
	['ITM-003', 'Printer toner', 'Supplies', 45, 50, 'Low stock'],
	['ITM-004', 'USB-C hub', 'Electronics', 12, 30, 'Reorder'],
	['ITM-005', 'A4 paper box', 'Supplies', 0, 20, 'Out of stock']
];
