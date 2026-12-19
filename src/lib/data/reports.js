// Mock data: replace with Supabase queries later
export const stats = [
	{ label: 'Saved reports', value: '24' },
	{ label: 'Scheduled reports', value: '8' },
	{ label: 'Exports this month', value: '46' },
	{ label: 'Last refresh', value: '10:42 AM' }
];

export const columns = ['Report name', 'Category', 'Owner', 'Last generated', 'Format', 'Availability'];

export const reports = [
	['Income statement', 'Finance', 'Finance team', 'Nov 30, 10:30', 'PDF', 'Ready'],
	['Stock valuation', 'Inventory', 'Operations', 'Nov 30, 09:15', 'XLSX', 'Ready'],
	['Sales by customer', 'Sales', 'Sales team', 'Nov 29, 17:40', 'PDF', 'Ready'],
	['Attendance summary', 'HR', 'HR team', 'Nov 29, 16:00', 'XLSX', 'Scheduled']
];
