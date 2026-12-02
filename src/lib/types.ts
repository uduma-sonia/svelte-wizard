import type { Component, Snippet } from 'svelte';

interface StepWizardContext extends StepComponentProps {
	registerStep: (id: string | number) => () => void;
	readonly options: WizardOptions;
	readonly animation: { flyInConfig: any; fadeOutConfig: any };
	readonly totalSteps: number;
}
type StepComponentProps = {
	wizardFormState: Record<string, any>;
	updateWizardState: (data: Record<string, any>) => void;
	nextStep: () => void;
	previousStep: () => void;
	skipTo: ({ step }: { step: number }) => void;
	skipToEnd: () => void;
	skipToStart: () => void;
	reset: () => void;
};
type StepsList = {
	Step: Component<any>;
	icon?: Component;
	title?: string;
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
	showTitles?: boolean;
	showStepCount?: boolean;
	showCheckIcon?: boolean;
	shouldAnimate?: boolean;
	showProgressBar?: boolean;
	clickableNavigation?: boolean;
	showSingleTitle?: boolean;
	showConnectorLine?: boolean;
	activeStep?: number;
};
type StepsInitialized = {
	currentStep: number;
	currentIndex: number;
};
type WizardComponentProps = {
	stepsList?: StepsList[];
	defaultFormState?: Record<string, unknown>;
	customClassnames?: CustomClassnames;
	options?: WizardOptions;
	onStepsInitialized?: ({ currentStep, currentIndex }: StepsInitialized) => void;
	onStepChange?: ({ activeIndex }: { activeIndex: number }) => void;
	wizardFormState?: any;
	children?: Snippet;
};

export type { StepWizardContext, StepComponentProps, WizardOptions, WizardComponentProps };
