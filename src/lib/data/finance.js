// Mock data: replace with Supabase queries later
export const stats = [
	{ label: 'Total income', value: '$248,560' },
	{ label: 'Total expenses', value: '$86,420' },
	{ label: 'Net profit', value: '$162,140' },
	{ label: 'Pending bills', value: '24' }
];

export const columns = ['Date', 'Reference', 'Account', 'Description', 'Amount', 'Status'];

export const transactions = [
	['Nov 28', 'TXN-2084', 'Sales', 'Client payment', '+$4,250', 'Posted'],
	['Nov 27', 'TXN-2083', 'Utilities', 'Electricity bill', '-$820', 'Posted'],
	['Nov 26', 'TXN-2082', 'Payroll', 'Monthly payroll', '-$18,400', 'Pending'],
	['Nov 25', 'TXN-2081', 'Sales', 'Service invoice', '+$3,900', 'Posted'],
	['Nov 24', 'TXN-2080', 'Supplies', 'Office materials', '-$460', 'Draft'],
	['Nov 23', 'TXN-2079', 'Sales', 'Product order', '+$2,180', 'Posted'],
	['Nov 22', 'TXN-2078', 'Utilities', 'Internet bill', '-$240', 'Pending']
];
