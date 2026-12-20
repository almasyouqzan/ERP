// Mock options: replace with Supabase queries later
export const customers = ['Northstar Ltd', 'Bluewave Co.', 'Urban Goods', 'Summit Works'];
export const suppliers = ['Vertex Supplies', 'OfficePro', 'TechSource', 'Prime Packaging'];
export const categories = ['Electronics', 'Furniture', 'Supplies'];
export const units = ['Piece', 'Box', 'Kg', 'Litre'];
export const accounts = ['Sales', 'Utilities', 'Payroll', 'Supplies', 'Bank', 'Cash', 'Accounts receivable', 'Accounts payable'];
export const nextNumbers = { invoice: 'INV-2049', purchaseOrder: 'PO-3029', item: 'ITM-006', journal: 'JE-1001' };

// Labels for the shared order pop-up (invoice and purchase order)
export const orderForms = {
	invoice: {
		title: 'Create invoice', subtitle: 'New sales invoice', submitLabel: 'Create invoice',
		partyLabel: 'Customer', parties: customers,
		numberLabel: 'Invoice number', number: nextNumbers.invoice,
		dateLabel: 'Invoice date', dueLabel: 'Due date'
	},
	purchaseOrder: {
		title: 'New purchase order', subtitle: 'Order goods from a supplier', submitLabel: 'Create order',
		partyLabel: 'Supplier', parties: suppliers,
		numberLabel: 'PO number', number: nextNumbers.purchaseOrder,
		dateLabel: 'Order date', dueLabel: 'Expected date'
	}
};
