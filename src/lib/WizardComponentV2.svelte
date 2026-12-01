<script lang="ts">
	import { onMount, type Component } from 'svelte';
	import { fly, fade } from 'svelte/transition';

	type Step = {
		wizardFormState: Record<string, any>;
		updateWizardState: (data: Record<string, any>) => void;
		nextStep: () => void;
		previousStep: () => void;
		skipTo: ({ step }: { step: number }) => void;
		skipToEnd: () => void;
		skipToStart: () => void;
		reset: () => void;
	};
	type StepsListType = {
		Step: Component<Step>;
		icon?: any;
		title?: string;
	};
	type CustomClassnames = {
		activeTitleClass?: string;
		inactiveTitleClass?: string;
		activeBarItemClass?: string;
		inactiveBgClass?: string;
		activeStepNumberClass?: string;
		inactiveStepNumberClass?: string;
	};
	type OptionsType = {
		showTitles?: boolean;
		showStepCount?: boolean;
		showCheckIcon?: boolean;
		shouldAnimate?: boolean;
		showProgressBar?: boolean;
		clickableNavigation?: boolean;
		showOneTitle?: boolean;
		activeStep?: number;
	};
	type StepsInitialized = {
		currentStep: number;
		currentIndex: number;
	};

	type WizardComponentProps = {
		stepsList: StepsListType[];
		defaultFormState?: Record<string, unknown>;
		customClassnames?: CustomClassnames;
		options?: OptionsType;
		onStepsInitialized?: ({ currentStep, currentIndex }: StepsInitialized) => void;
		onStepChange?: ({ activeIndex }: { activeIndex: number }) => void;
		wizardFormState?: any;
	};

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
		options = $bindable(defaultOptions)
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

	const nextStep = () => {
		animateFromRight = false;
		if (Number(mergedOptions?.activeStep || 1) < stepsList?.length) {
			const nextStep = Number(options?.activeStep || 1) + 1;
			options = { ...mergedOptions, activeStep: nextStep };
			onStepChange?.({ activeIndex: nextStep });
		}
	};
	const previousStep = () => {
		animateFromRight = true;
		if (Number(mergedOptions?.activeStep || 1) > 0) {
			const nextStep = Number(options?.activeStep || 1) - 1;
			options = { ...mergedOptions, activeStep: nextStep };
			onStepChange?.({ activeIndex: nextStep });
		}
	};
	const skipTo = (event: { step: number }) => {
		options = { ...mergedOptions, activeStep: event.step };
	};
	const skipToEnd = () => {
		skipTo({ step: stepsList.length });
	};
	const skipToStart = () => {
		skipTo({ step: 1 });
	};
	const reset = () => {
		skipToStart();
		wizardFormState = {};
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

	onMount(() => {
		const step = Number(options?.activeStep || 0) + 1;
		const payload = { currentIndex: Number(options?.activeStep || 1), currentStep: step };
		onStepsInitialized?.(payload);
	});
</script>

<div>
	<div class="overflow_hidden">
		{#if stepsList.length}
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
		{/if}
	</div>
</div>
