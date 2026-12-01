<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { onMount } from 'svelte';
	import { getWizard } from './wizard-context.js';

	let { step, children } = $props();
	const wizardContext = getWizard();

	onMount(() => {
		return wizardContext.registerStep(step);
	});
</script>

{#if step === wizardContext.options.activeStep}
	<div
		in:fly={wizardContext.animation.flyInConfig}
		out:fade={wizardContext.animation.fadeOutConfig}
	>
		<div class="text-white text-3xl">
			{@render children?.()}
		</div>
	</div>
{/if}
