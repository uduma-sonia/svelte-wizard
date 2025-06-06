<script lang="ts">
	import Check from './Check.svelte';
	import { fly, fade } from 'svelte/transition';

	type Step = {
		step: any;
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

	type StepperOptions = {
		showTitles?: boolean;
		showStepCount?: boolean;
		showCheckIcon?: boolean;
		shouldAnimate?: boolean;
		showProgressBar?: boolean;
		clickableNavigation?: boolean;
		showOneTitle?: boolean;
		defaultStep?: number;
	};

	type StepperProps = {
		stepsList: Step[];
		defaultFormState?: Record<string, unknown>;
		customClassnames?: CustomClassnames;
		options?: StepperOptions;
		onStepsInitialized?: (currentIndex: number) => void;
		onStepChange?: ({ activeIndex }: { activeIndex: number }) => void;
		currentIndex?: number;
		wizardFormState?: any;
	};

	let {
		options,
		stepsList,
		defaultFormState = {},
		customClassnames,
		onStepsInitialized,
		onStepChange,
		currentIndex = $bindable(0),
		wizardFormState = $bindable(defaultFormState)
	}: StepperProps = $props();

	let defaultOptions = {
		showTitles: true,
		showCheckIcon: false,
		showStepCount: true,
		clickableNavigation: false,
		shouldAnimate: true,
		showProgressBar: true,
		defaultStep: 0,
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

	let animateFromRight = $state(true);
	let mergedOptions: StepperOptions = $state({});
	let mergedClassnames = $state(defaultClassnames);

	let currentStep: number = $state(0);
	let stepLength = $state(stepsList.length);

	let fadeOutConfig = $derived({
		delay: mergedOptions?.shouldAnimate ? 0 : 0,
		duration: mergedOptions?.shouldAnimate ? 0 : 0
	});
	let flyInConfig = $derived({
		x: mergedOptions?.shouldAnimate ? (animateFromRight ? -70 : 70) : '',
		duration: mergedOptions?.shouldAnimate ? 600 : 0,
		delay: mergedOptions?.shouldAnimate ? 100 : 0
	});

	const handleNext = () => {
		animateFromRight = false;
		if (currentStep < stepsList.length - 1) {
			currentStep += 1;
			onStepChange?.({ activeIndex: currentStep });
		}
	};

	const handleBack = () => {
		animateFromRight = true;
		if (currentStep > 0) {
			currentStep -= 1;
			onStepChange?.({ activeIndex: currentStep });
		}
	};
	const handleSkipTo = (event: number) => {
		if (event) {
			currentStep = event;
		} else {
			currentStep = event;
		}
	};
	const handleSkipToEnd = () => {
		handleSkipTo(stepsList.length - 1);
	};
	const handleSkipToStart = () => {
		handleSkipTo(0);
	};
	const handleReset = () => {
		handleSkipToStart();
		wizardFormState = {};
	};

	const handleStateUpdate = (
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
	const handleNavigation = (index: number) => {
		if (mergedOptions?.clickableNavigation) handleSkipTo(index);
	};

	$effect(() => {
		if (options) {
			mergedOptions = { ...defaultOptions, ...options };
		}
		if (customClassnames) {
			mergedClassnames = { ...defaultClassnames, ...customClassnames };
		}
	});

	$effect(() => {
		let _step = mergedOptions?.defaultStep || currentStep;
		onStepsInitialized?.(_step);
	});
	$effect(() => {
		currentIndex = currentStep;
	});
	$effect(() => {
		currentStep = mergedOptions?.defaultStep || 0;
	});
</script>

<div>
	{#if mergedOptions?.showProgressBar}
		{#if mergedOptions?.showOneTitle && mergedOptions?.showTitles}
			{#each stepsList as { title }, index}
				{#if currentStep === index}
					<p class="progress_single_title {mergedClassnames?.activeTitleClass}">
						{title}
					</p>
				{/if}
			{/each}
		{:else}
			<div class="progress_bar_wrapper">
				{#each stepsList as item, index}
					{@const step_title_class =
						index <= currentStep
							? mergedClassnames?.activeTitleClass
							: mergedClassnames?.inactiveTitleClass}

					{@const progress_bar_item_wrapper_class =
						index <= currentStep
							? mergedClassnames?.activeBarItemClass
							: mergedClassnames?.inactiveBarItemClass}
					{@const progress_separator_line_class =
						index < currentStep
							? mergedClassnames?.activeBarItemClass
							: mergedClassnames?.inactiveBarItemClass}
					{@const stepNumberClass =
						index <= currentStep
							? mergedClassnames?.activeStepNumberClass
							: mergedClassnames?.inactiveStepNumberClass}
					{@const _cursor = mergedOptions?.clickableNavigation ? 'pointer' : 'inherit'}

					<button
						class="progress_bar_item_wrapper {progress_bar_item_wrapper_class}"
						style="cursor: {_cursor}"
						onclick={() => handleNavigation(index)}
					>
						{#if item.icon}
							<item.icon />
						{:else if mergedOptions?.showStepCount}
							<div style="display: flex;	align-items: center; justify-content: center;">
								{#if currentStep > index && mergedOptions?.showCheckIcon}
									<Check />
								{:else}
									<span class={stepNumberClass}>{index + 1}</span>
								{/if}
							</div>
						{/if}
						{#if mergedOptions?.showTitles}
							<p
								class="step_title {step_title_class}"
								class:left_0={index === 0}
								class:right_0={index + 1 === stepLength}
							>
								{item.title}
							</p>
						{/if}
					</button>

					{#if index < stepLength - 1}
						<div class="progress_separator_line {progress_separator_line_class}"></div>
					{/if}
				{/each}
			</div>
		{/if}
	{/if}

	<div class="overflow_hidden">
		{#if stepLength}
			{#each stepsList as item, index (index)}
				{#if currentStep === index}
					<div in:fly={flyInConfig} out:fade={fadeOutConfig}>
						<item.step
							{wizardFormState}
							{handleStateUpdate}
							{handleNext}
							{handleBack}
							{handleSkipTo}
							{handleSkipToEnd}
							{handleSkipToStart}
							{handleReset}
						/>
					</div>
				{/if}
			{/each}
		{/if}
	</div>
</div>

<style>
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
	}
	button {
		outline: none;
		border: none;
	}
	.progress_bar_wrapper {
		position: relative;
		display: flex;
		align-items: center;
		gap: 8px;
		justify-content: space-between;
		padding-top: 32px;
		padding-bottom: 32px;
	}
	.progress_bar_item_wrapper {
		position: relative;
		z-index: 99;
		width: 30px;
		height: 30px;
		border-radius: 999px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.progress_single_title {
		text-align: center;
		padding: 20px 10px;
		font-size: 20px;
	}

	.progress_separator_line {
		flex: 1 1 0;
		height: 4px;
	}
	.step_title {
		position: absolute;
		top: 100%;
		font-size: 16px;
		width: max-content;
		padding-top: 6px;
	}
	.left_0 {
		left: 0px;
	}
	.right_0 {
		right: 0px;
	}
	.active_bg_color {
		background-color: #00a15d;
	}
	.inactive_bg_color {
		background-color: #d7d0d0;
	}
	.active_title_color {
		color: #000000;
	}
	.inactive_title_color {
		color: #888888;
	}
	.active_step_number_color {
		color: #ffffff;
	}
	.inactive_step_number_color {
		color: #000000;
	}
	.overflow_hidden {
		overflow-x: hidden;
	}
</style>
