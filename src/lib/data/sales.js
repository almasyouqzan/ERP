// Mock data: replace with Supabase queries later
export const stats = [
	{ label: 'Sales this month', value: '$78,450' },
	{ label: 'Open orders', value: '36' },
	{ label: 'Unpaid invoices', value: '14' },
	{ label: 'New customers', value: '8' }
];

export const columns = ['Order #', 'Customer', 'Order date', 'Delivery date', 'Total', 'Status'];

export const orders = [
	['SO-1048', 'Northstar Ltd', 'Nov 28', 'Dec 03', '$4,250', 'Confirmed'],
	['SO-1047', 'Bluewave Co.', 'Nov 27', 'Dec 04', '$2,180', 'Processing'],
	['SO-1046', 'Urban Goods', 'Nov 26', 'Nov 30', '$1,560', 'Awaiting'],
	['SO-1045', 'Summit Works', 'Nov 25', 'Nov 29', '$3,900', 'Delivered']
];
