export const input =
	'mt-1.5 w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-normal text-slate-800 focus:border-[#f47721] focus:outline-2 focus:outline-[#f47721]/30';

// White card used across every page
export const card = 'rounded-xl border border-slate-200 bg-white p-4';

export const fmt = (n) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export const today = () => new Date().toISOString().slice(0, 10);
