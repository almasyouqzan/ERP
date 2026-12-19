// Mock data: replace with Supabase queries later
export const sections = [
	'Organization profile', 'Users & permissions', 'Roles and access', 'Notifications',
	'Tax & currency', 'Document numbering', 'Integrations', 'Security & audit log'
];

export const fields = [
	{ key: 'name', label: 'Organization name' },
	{ key: 'legalName', label: 'Legal / registered name' },
	{ key: 'email', label: 'Business email', type: 'email' },
	{ key: 'phone', label: 'Phone number', type: 'tel' },
	{ key: 'taxNumber', label: 'Tax registration number' },
	{ key: 'currency', label: 'Base currency' },
	{ key: 'yearStart', label: 'Financial year starts' },
	{ key: 'timeZone', label: 'Time zone' }
];

export const organization = {
	name: 'Acme Corporation',
	legalName: 'Acme Corporation (Pvt.) Ltd.',
	email: 'admin@acme.example',
	phone: '+92 300 1234567',
	taxNumber: 'NTN-0000000',
	currency: 'PKR — Pakistani Rupee',
	yearStart: '1 July',
	timeZone: 'Asia/Karachi (UTC+05:00)'
};
