// Which pop-up is open ('invoice' | 'purchaseOrder' | 'item' | 'journal' | null) and the toast message
export const modal = $state({ open: null, toast: '' });

export function openModal(id) {
	modal.open = id;
}

export function notify(message) {
	modal.toast = message;
	setTimeout(() => (modal.toast = ''), 3500);
}
