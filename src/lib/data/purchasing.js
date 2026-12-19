// Mock data: replace with Supabase queries later
export const stats = [
	{ label: 'Purchase this month', value: '$42,800' },
	{ label: 'Open purchase orders', value: '18' },
	{ label: 'Suppliers', value: '64' },
	{ label: 'Awaiting approval', value: '5' }
];

export const columns = ['PO #', 'Supplier', 'Order date', 'Expected date', 'Total', 'Status'];

export const orders = [
	['PO-3028', 'Vertex Supplies', 'Nov 28', 'Dec 02', '$6,250', 'Approved'],
	['PO-3027', 'OfficePro', 'Nov 27', 'Dec 05', '$1,480', 'Pending'],
	['PO-3026', 'TechSource', 'Nov 26', 'Dec 01', '$8,900', 'Received'],
	['PO-3025', 'Prime Packaging', 'Nov 25', 'Dec 03', '$2,350', 'Draft']
];
