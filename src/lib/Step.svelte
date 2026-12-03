<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { onMount } from 'svelte';
	import { getInternalWizard } from './wizard-context.js';

	let { step, children } = $props();

	const wizard = getInternalWizard();
	const { animation } = wizard;

	onMount(() => {
		return wizard.registerStep(step);
	});
</script>

{#if step === wizard.activeStep}
	<div in:fly={animation.flyInConfig} out:fade={animation.fadeOutConfig}>
		<div class="text-white text-3xl">
			{@render children?.()}
		</div>
	</div>
{/if}
