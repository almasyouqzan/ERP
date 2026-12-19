<script>
	// tones lets a page override a color, e.g. { 'On track': 'blue' }
	let { status, tones = {} } = $props();

	const green = 'bg-emerald-50 text-emerald-700';
	const amber = 'bg-amber-50 text-amber-700';
	const red = 'bg-red-50 text-red-600';

	const styles = {
		Paid: green,
		Posted: green,
		Active: green,
		'Above target': green,
		'Needs review': amber,
		Ready: green,
		Scheduled: 'bg-blue-50 text-blue-700',
		'On track': green,
		'At risk': amber,
		Planning: 'bg-blue-50 text-blue-700',
		Approved: green,
		Received: 'bg-blue-50 text-blue-700',
		Confirmed: green,
		Delivered: green,
		Processing: 'bg-blue-50 text-blue-700',
		Awaiting: amber,
		'In stock': green,
		Pending: amber,
		Review: amber,
		'On leave': amber,
		'Low stock': amber,
		Overdue: red,
		Reorder: red,
		'Out of stock': red,
		Draft: 'bg-slate-100 text-slate-600'
	};
</script>

<span class="rounded-full px-3 py-1 font-semibold whitespace-nowrap {tones[status] === 'blue' ? 'bg-blue-50 text-blue-700' : styles[status]}">{status}</span>
