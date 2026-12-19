<script>
	import { onMount } from 'svelte';
	import { modal } from '#lib/stores/modal.svelte.js';

	let { title, subtitle = '', submitLabel = 'Save', disabled = false, onsave, children } = $props();
	let dialog;

	onMount(() => dialog.showModal());

	function close() {
		modal.open = null;
	}

	function submit(event) {
		event.preventDefault();
		onsave();
		close();
	}
</script>

<dialog
	bind:this={dialog}
	onclose={close}
	onclick={(event) => event.target === dialog && close()}
	class="m-auto w-[min(44rem,calc(100%-2rem))] rounded-xl p-0 text-slate-800 shadow-xl backdrop:bg-slate-900/50"
>
	<form onsubmit={submit}>
		<header class="flex items-start justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
			<div>
				<h2 class="text-sm font-bold">{title}</h2>
				{#if subtitle}<p class="text-xs text-slate-500">{subtitle}</p>{/if}
			</div>
			<button type="button" onclick={close} aria-label="Close" class="text-lg text-slate-500">✕</button>
		</header>
		<div class="max-h-[65vh] space-y-5 overflow-y-auto px-6 py-5">{@render children()}</div>
		<footer class="flex justify-end gap-3 border-t border-slate-200 px-6 py-4">
			<button type="button" onclick={close} class="rounded-md border border-slate-200 px-5 py-2 text-xs font-semibold">
				Cancel
			</button>
			<button {disabled} class="rounded-md bg-[#f47721] px-5 py-2 text-xs font-semibold text-white disabled:opacity-50">
				{submitLabel}
			</button>
		</footer>
	</form>
</dialog>
