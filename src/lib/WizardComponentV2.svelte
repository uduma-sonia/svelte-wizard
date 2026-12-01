<script lang="ts">
	import { onMount } from 'svelte';
	import { fly, fade } from 'svelte/transition';
	import { setContext } from 'svelte';
	import type { WizardComponentProps, OptionsType, StepWizardContext } from './types.js';

	let defaultOptions = {
		showTitles: true,
		showCheckIcon: false,
		showStepCount: true,
		clickableNavigation: false,
		shouldAnimate: true,
		showProgressBar: true,
		activeStep: 1,
		showOneTitle: false
	};
	let defaultClassnames = {
		activeTitleClass: 'active_title_color',
		inactiveTitleClass: 'inactive_title_color',
		activeBarItemClass: 'active_bg_color',
		inactiveBarItemClass: 'inactive_bg_color',
		activeStepNumberClass: 'active_step_number_color',
		inactiveStepNumberClass: 'inactive_step_number_color'
	};

	let {
		stepsList,
		defaultFormState = {},
		customClassnames,
		onStepsInitialized,
		onStepChange,
		wizardFormState = $bindable(defaultFormState),
		options = $bindable(defaultOptions),
		children
	}: WizardComponentProps = $props();

	let animateFromRight = $state(true);
	let mergedOptions: OptionsType = $derived({ ...defaultOptions, ...options });
	let animation = $derived({
		fadeOutConfig: {
			delay: options?.shouldAnimate ? 0 : 0,
			duration: options?.shouldAnimate ? 0 : 0
		},
		flyInConfig: {
			x: options?.shouldAnimate ? (animateFromRight ? -70 : 70) : '',
			duration: options?.shouldAnimate ? 600 : 0,
			delay: options?.shouldAnimate ? 100 : 0
		}
	});
	let registeredSteps = $state(new Map<string | number, boolean>());

	const registerStep = (id: string | number) => {
		registeredSteps.set(id, true);
		return () => {
			registeredSteps.delete(id);
		};
	};
	const totalSteps = $derived(
		Number(stepsList?.length && !children ? stepsList?.length : registeredSteps.size)
	);

	const nextStep = () => {
		animateFromRight = false;
		if (Number(mergedOptions?.activeStep || 1) < totalSteps) {
			const nextStep = Number(options?.activeStep || 1) + 1;
			options = { ...mergedOptions, activeStep: nextStep };
			onStepChange?.({ activeIndex: nextStep });
		}
	};
	const previousStep = () => {
		animateFromRight = true;
		if (Number(mergedOptions?.activeStep || 1) > 1) {
			const nextStep = Number(options?.activeStep || 1) - 1;
			options = { ...mergedOptions, activeStep: nextStep };
			onStepChange?.({ activeIndex: nextStep });
		}
	};
	const updateWizardState = (
		field: string | Record<string, unknown>,
		value?: string | Record<string, unknown>
	) => {
		if (typeof field === 'string') {
			wizardFormState = { ...wizardFormState, [field]: value };
		} else if (typeof field === 'object') {
			if (value?.replaceAll) {
				wizardFormState = field;
			} else {
				wizardFormState = { ...wizardFormState, ...field };
			}
		}
	};
	const skipTo = (event: { step: number }) => {
		options = { ...mergedOptions, activeStep: event.step };
	};
	const skipToEnd = () => {
		skipTo({ step: totalSteps });
	};
	const skipToStart = () => {
		skipTo({ step: 1 });
	};
	const reset = () => {
		skipTo({ step: 1 });
		wizardFormState = {};
	};

	onMount(() => {
		const step = Number(options?.activeStep || 0) + 1;
		const payload = { currentIndex: Number(options?.activeStep || 1), currentStep: step };
		onStepsInitialized?.(payload);
	});

	setContext<StepWizardContext>('StepWizard', {
		get options() {
			return mergedOptions;
		},
		get wizardFormState() {
			return wizardFormState;
		},
		get animation() {
			return animation;
		},
		get totalSteps() {
			return totalSteps;
		},
		registerStep,
		nextStep,
		previousStep,
		updateWizardState,
		skipTo,
		skipToStart,
		skipToEnd,
		reset
	});
</script>

<div>
	{#if stepsList?.length && !children}
		<div class="overflow_hidden">
			{#each stepsList as item, index (item.title)}
				{#if Number(mergedOptions?.activeStep) - 1 === index}
					<div in:fly={animation.flyInConfig} out:fade={animation.fadeOutConfig}>
						<item.Step
							{wizardFormState}
							{updateWizardState}
							{nextStep}
							{previousStep}
							{skipTo}
							{skipToEnd}
							{skipToStart}
							{reset}
						/>
					</div>
				{/if}
			{/each}
		</div>
	{/if}

	{#if !stepsList?.length}
		{#if children}
			{@render children()}
		{/if}
	{/if}
</div>
