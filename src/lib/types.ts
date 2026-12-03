import type { Component, Snippet } from 'svelte';

interface StepWizardContext {
	wizardFormState: Record<string, any>;
	updateWizardState: (data: Record<string, any>) => void;
	nextStep: () => void;
	previousStep: () => void;
	skipTo: ({ step }: { step: number }) => void;
	skipToEnd: () => void;
	skipToStart: () => void;
	reset: () => void;
	clearState: () => void;
}

interface InternalStepWizardContext {
	registerStep: (id: string | number) => () => void;
	readonly activeStep: number;
	readonly animation: { flyInConfig: any; fadeOutConfig: any };
	readonly totalSteps: number;
}

type StepsListType = {
	Step: Component<any>;
	title?: string;
	Icon?: Component<any>;
	iconProps?: Record<string, any>;
};
type CustomClassnames = {
	activeTitleClass?: string;
	inactiveTitleClass?: string;
	activeBarItemClass?: string;
	inactiveBgClass?: string;
	activeStepNumberClass?: string;
	inactiveStepNumberClass?: string;
};
type WizardOptions = {
	showSingleTitle?: boolean;
	showStepCount?: boolean;
	showTitles?: boolean;
	showCheckIcon?: boolean;
	clickableNavigation?: boolean;
	shouldAnimate?: boolean;
	showConnectorLine?: boolean;
	showProgressBar?: boolean;
	activeStep?: number;
};
type StepsInitialized = {
	currentStep: number;
	currentIndex: number;
};
type WizardComponentProps = {
	stepsList?: StepsListType[];
	customClassnames?: CustomClassnames;
	options?: WizardOptions;
	onStepsInitialized?: (arg: StepsInitialized) => void;
	onStepChange?: ({ activeIndex }: { activeIndex: number }) => void;
	wizardFormState?: Record<string, any>;
	children?: Snippet;
};
export type {
	StepWizardContext,
	WizardOptions,
	WizardComponentProps,
	StepsListType,
	InternalStepWizardContext
};
