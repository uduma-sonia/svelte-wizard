import { getContext } from 'svelte';
import type { StepWizardContext } from './types.js';

export default function getWizard() {
	const wizard = getContext<StepWizardContext>('StepWizard');
	if (!wizard) {
		throw new Error('getWizard must be called inside WizardComponent');
	}
	return wizard;
}
