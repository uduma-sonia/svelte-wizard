<script lang="ts">
	import { onMount } from 'svelte';
	import { fly, fade } from 'svelte/transition';
	import { setContext } from 'svelte';
	import type {
		WizardComponentProps,
		WizardOptions,
		StepWizardContext,
		InternalStepWizardContext
	} from './types.js';
	import Check from './Check.svelte';

	let defaultOptions: WizardOptions = {
		showSingleTitle: false,
		showStepCount: true,
		showTitles: true,
		showCheckIcon: false,
		clickableNavigation: false,
		shouldAnimate: true,
		showProgressBar: true,
		activeStep: 1,
		showConnectorLine: true
	};

	let defaultClassnames = {
		activeTitleClass: 'active_title_class',
		inactiveTitleClass: 'inactive_title_class',
		activeBarItemClass: 'active_bg_class',
		inactiveBarItemClass: 'inactive_bg_class',
		activeStepNumberClass: 'active_step_number_class',
		inactiveStepNumberClass: 'inactive_step_number_class'
	};

	let {
		children,
		stepsList,
		customClassnames,
		onStepsInitialized,
		onStepChange,
		wizardFormState = $bindable({}),
		options = $bindable({})
	}: WizardComponentProps = $props();

	let mergedClassnames = $derived({ ...defaultClassnames, ...customClassnames });
	let mergedOptions: WizardOptions = $derived({ ...defaultOptions, ...options });
	let registeredSteps = $state(new Map<string | number, boolean>());
	let stepLength = $derived(Number(stepsList?.length));
	let totalSteps = $derived(Number(stepLength && !children ? stepLength : registeredSteps.size));
	let animation = $derived({
		fadeOutConfig: {
			delay: options?.shouldAnimate ? 0 : 0,
			duration: options?.shouldAnimate ? 0 : 0
		},
		flyInConfig: {
			x: options?.shouldAnimate ? 70 : '',
			duration: options?.shouldAnimate ? 600 : 0,
			delay: options?.shouldAnimate ? 100 : 0
		}
	});

	const registerStep = (id: string | number) => {
		registeredSteps.set(id, true);
		return () => {
			registeredSteps.delete(id);
		};
	};
	const nextStep = () => {
		if (Number(mergedOptions?.activeStep || 1) < totalSteps) {
			const nextStep = Number(options?.activeStep || 1) + 1;
			skipTo({ step: nextStep });
			onStepChange?.({ activeIndex: nextStep });
		}
	};
	const previousStep = () => {
		if (Number(mergedOptions?.activeStep || 1) > 1) {
			const nextStep = Number(options?.activeStep || 1) - 1;
			skipTo({ step: nextStep });
			onStepChange?.({ activeIndex: nextStep });
		}
	};
	const updateWizardState = (
		field: string | Record<string, unknown>,
		value?: string | { replaceAll: boolean }
	) => {
		if (typeof field === 'string') {
			wizardFormState = { ...wizardFormState, [field]: value };
		} else if (typeof field === 'object' && field !== null) {
			if (
				typeof value === 'object' &&
				value !== null &&
				'replaceAll' in value &&
				value.replaceAll
			) {
				wizardFormState = field;
			} else {
				wizardFormState = { ...wizardFormState, ...field };
			}
		}
	};

	const getClassNames = (index: number) => {
		const {
			activeTitleClass,
			inactiveTitleClass,
			activeBarItemClass,
			inactiveBarItemClass,
			activeStepNumberClass,
			inactiveStepNumberClass
		} = mergedClassnames;
		const _activeStep = Number(mergedOptions?.activeStep) - 1;

		const title_class = index <= _activeStep ? activeTitleClass : inactiveTitleClass;
		const button_class = index <= _activeStep ? activeBarItemClass : inactiveBarItemClass;
		const separator_line_class = index < _activeStep ? activeBarItemClass : inactiveBarItemClass;
		const step_number_class =
			index <= _activeStep ? activeStepNumberClass : inactiveStepNumberClass;

		return {
			title_class,
			button_class,
			separator_line_class,
			step_number_class
		};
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
	const clearState = () => {
		wizardFormState = {};
	};
	const handleNavigation = (val: number) => {
		if (mergedOptions?.clickableNavigation) skipTo({ step: val });
	};

	onMount(() => {
		const step = Number(options?.activeStep || 0) + 1;
		const payload = { currentIndex: Number(options?.activeStep || 1), currentStep: step };
		onStepsInitialized?.(payload);
	});

	setContext<InternalStepWizardContext>('internalStepWizard', {
		get activeStep() {
			return mergedOptions.activeStep || 1;
		},
		get animation() {
			return animation;
		},
		get totalSteps() {
			return totalSteps;
		},
		registerStep
	});

	setContext<StepWizardContext>('StepWizard', {
		get wizardFormState() {
			return wizardFormState;
		},
		nextStep,
		previousStep,
		updateWizardState,
		skipTo,
		skipToStart,
		skipToEnd,
		reset,
		clearState
	});
</script>

<div>
	{#if mergedOptions?.showProgressBar}
		{#if mergedOptions?.showSingleTitle && mergedOptions?.showTitles}
			{#each stepsList as { title }, index}
				{#if Number(mergedOptions?.activeStep) - 1 === index}
					<p class="progress_single_title {mergedClassnames?.activeTitleClass}">
						{title}
					</p>
				{/if}
			{/each}
		{:else if !mergedOptions?.showSingleTitle && mergedOptions?.showTitles}
			<div class="progress_bar_wrapper">
				{#each stepsList as item, index (item.title)}
					{@const step_title_class = getClassNames(index).title_class}
					{@const progress_bar_item_wrapper_class = getClassNames(index).button_class}
					{@const separator_line_class = getClassNames(index).separator_line_class}
					{@const step_number_class = getClassNames(index).step_number_class}
					{@const _cursor = mergedOptions?.clickableNavigation ? 'pointer' : 'inherit'}

					<button
						class="progress_bar_item_wrapper {progress_bar_item_wrapper_class}"
						style="cursor: {_cursor}"
						onclick={() => handleNavigation(index + 1)}
					>
						{#if item.Icon}
							<item.Icon {...item.iconProps} />
						{:else if mergedOptions?.showStepCount}
							<div style="display: flex;	align-items: center; justify-content: center;">
								{#if Number(mergedOptions?.activeStep) > index + 1 && mergedOptions?.showCheckIcon}
									<Check />
								{:else}
									<span class={step_number_class}>{index + 1}</span>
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

					{#if mergedOptions?.showConnectorLine}
						{#if index < Number(stepLength) - 1}
							<div class="progress_separator_line {separator_line_class}"></div>
						{/if}
					{/if}
				{/each}
			</div>
		{/if}
	{/if}

	{#if stepLength && !children}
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

	{#if !stepLength}
		{#if children}
			{@render children()}
		{/if}
	{/if}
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
	.active_bg_class {
		background-color: #00a15d;
	}
	.inactive_bg_class {
		background-color: #d7d0d0;
	}
	.active_title_class {
		color: #000000;
	}
	.inactive_title_class {
		color: #888888;
	}
	.active_step_number_class {
		color: #ffffff;
	}
	.inactive_step_number_class {
		color: #000000;
	}
	.overflow_hidden {
		overflow-x: hidden;
	}
</style>
