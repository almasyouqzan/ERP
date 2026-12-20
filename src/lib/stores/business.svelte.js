// Which business is selected in the top bar ('all' = every business together)
export const business = $state({ selected: 'all' });

const formats = {
	money: (n) => '$' + Math.round(n).toLocaleString('en-US'),
	count: (n) => Math.round(n).toLocaleString('en-US'),
	percent: (n) => Number(n.toFixed(1)) + '%',
	growth: (n) => (n > 0 ? '+' : '') + Number(n.toFixed(1)) + '%',
	text: (v) => v
};
const total = (list) => list.reduce((a, b) => a + b, 0);

// Stat cards: { label, kind, values: { businessId: number }, all? }
// "All businesses" adds the numbers up (averages percentages) unless `all` is given.
export function figures(defs) {
	return defs.map((d) => {
		const list = Object.values(d.values);
		const average = d.kind === 'percent' || d.kind === 'growth';
		const raw =
			business.selected !== 'all'
				? d.values[business.selected]
				: (d.all ?? (average ? total(list) / list.length : total(list)));
		return { ...d, value: formats[d.kind](raw) };
	});
}

// Table rows: [[businessId, row], ...] -> the rows for the selected business
export function forBusiness(records) {
	return records
		.filter(([id]) => business.selected === 'all' || id === business.selected)
		.map(([, row]) => row);
}

// Something written out for each view: { all, trading, retail, ... }
export const byBusiness = (options) => options[business.selected];

// Lists of numbers per business: one business, or all of them added together
export const sumLists = (lists) => lists[0].map((_, i) => total(lists.map((l) => l[i])));
export const pick = (perBusiness, combine) =>
	business.selected === 'all' ? combine(Object.values(perBusiness)) : perBusiness[business.selected];
