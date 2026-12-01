import type { Component, Snippet } from 'svelte';

interface StepWizardContext extends StepComponentProps {
	registerStep: (id: string | number) => () => void;
	readonly options: OptionsType;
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
type StepsListType = {
	Step: Component<any>;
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
	stepsList?: StepsListType[];
	defaultFormState?: Record<string, unknown>;
	customClassnames?: CustomClassnames;
	options?: OptionsType;
	onStepsInitialized?: ({ currentStep, currentIndex }: StepsInitialized) => void;
	onStepChange?: ({ activeIndex }: { activeIndex: number }) => void;
	wizardFormState?: any;
	children?: Snippet;
};

export type { StepWizardContext, StepComponentProps, OptionsType, WizardComponentProps };
