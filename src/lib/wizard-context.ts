import { getContext } from 'svelte';
import type { InternalStepWizardContext, StepWizardContext } from './types.js';

export function getWizard() {
	const wizard = getContext<StepWizardContext>('StepWizard');
	if (!wizard) {
		throw new Error('getWizard must be called inside WizardComponent');
	}
	return wizard;
}
export function getInternalWizard() {
	const wizard = getContext<InternalStepWizardContext>('internalStepWizard');
	if (!wizard) {
		throw new Error('getInternalWizard must be called inside WizardComponent');
	}
	return wizard;
}
