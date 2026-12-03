# Svelte Wizard

A flexible and highly customizable stepper component for Svelte, perfect for building multi-step forms with progress indicators. With Svelte Wizard, you can style each step, control navigation, and manage form state your way.

You can try Svelte Wizard on this [playground](https://svelte.dev/playground/740a81ce5023497eba5c4ebd7f8ec6ad?version=5.1.16).

## Features

- Custom styling for steps, titles, and progress bar
- Step navigation and active step tracking
- Built-in customizable progress bar
- Animated transitions
- Event dispatching
- Centralized form state

## Installation

First, install the `svelte-wizard` package before using it in your project.

```bash
npm install svelte-wizard
```

## Basic usage

This is the bare minimum needed to get started with the wizard. Put each step in its own file so you can manage step state cleanly and access the wizard API in each step.

```svelte
<!-- ParentComponent.svelte -->
<script>
	import { Step, WizardComponent } from 'svelte-wizard';
	import StepOne from './StepOne.svelte';
	import StepThree from './StepThree.svelte';
	import StepTwo from './StepTwo.svelte';
</script>

<WizardComponent options={{ shouldAnimate: false }}>
	<Step step={1}>
		<StepOne />
	</Step>
	<Step step={2}>
		<StepTwo />
	</Step>
	<Step step={3}>
		<StepThree />
	</Step>
</WizardComponent>
```

### WizardComponent props

| Prop                 | Type                                               | Description                                                             |
| -------------------- | -------------------------------------------------- | ----------------------------------------------------------------------- |
| `options`            | `($bindable) WizardOptions`                        | Config options for the wizard's behavior and UI                         |
| `stepsList`          | `StepsList[]`                                      | Array of step components to render in the wizard                        |
| `wizardFormState`    | `($bindable) Record<string, any>`                  | Shared form state object across wizard steps                            |
| `customClassnames`   | `CustomClassnames`                                 | Custom CSS classes for styling wizard progress bar elements             |
| `onStepsInitialized` | `(arg: StepsInitialized) => void`                  | Callback fired when wizard steps are initialized                        |
| `onStepChange`       | `({ activeStep }: { activeStep: number }) => void` | Callback fired when the active step changes. It returns the active step |

Inside each step component, you have access to the wizard's API:

```svelte
<!-- StepOne.svelte -->
<script>
	import { getWizard } from 'svelte-wizard';

	const wizard = getWizard();
	const {
		wizardFormState,
		updateWizardState,
		nextStep,
		previousStep,
		...
	} = wizard;
</script>
```

### getWizard API

| Name                | Type                                                                                             | Description                                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `wizardFormState`   | `Record<string, any>`                                                                            | Shared form state object across wizard steps                                                                                                     |
| `updateWizardState` | `(state: string \| Record<string, unknown>, option?: string \| { replaceAll: boolean }) => void` | Updates a single field by key/value, merges an object into `wizardFormState`, or replaces the entire state when `{ replaceAll: true }` is passed |
| `nextStep`          | `() => void`                                                                                     | Move to the next step                                                                                                                            |
| `previousStep`      | `() => void`                                                                                     | Move to the previous step                                                                                                                        |
| `reset`             | `() => void`                                                                                     | Resets form state and returns to the first step                                                                                                  |
| `skipToStart`       | `() => void`                                                                                     | Skips to the first step                                                                                                                          |
| `skipToEnd`         | `() => void`                                                                                     | Skips to the final step                                                                                                                          |
| `skipTo`            | `({ step }: { step: number }) => void`                                                           | Skips to a specific step                                                                                                                         |

## With options

You can pass default `options` into the wizard to change the behavior and look.

```svelte
<!-- ParentComponent.svelte -->
<script lang="ts">
	import { Step, WizardComponent } from 'svelte-wizard';
	import StepOne from './StepOne.svelte';

	let options = $state({
		showSingleTitle: false,
		showStepCount: true
		// ...
	});
</script>

<WizardComponent {options}>
	<Step step={1}>
		<StepOne />
	</Step>
</WizardComponent>
```

### Option props

| Prop                  | Type      | Default | Description                                                                                   |
| --------------------- | --------- | ------- | --------------------------------------------------------------------------------------------- |
| `showSingleTitle`     | `boolean` | `false` | Show one active step title at a time (requires `showTitles` and `showProgressBar` to be true) |
| `showStepCount`       | `boolean` | `true`  | Show the step numbers in the progress bar indicator (step icons will override this)           |
| `showTitles`          | `boolean` | `true`  | Show the title for each step                                                                  |
| `showCheckIcon`       | `boolean` | `false` | Show the check icon on completed steps (will override the step count)                         |
| `clickableNavigation` | `boolean` | `false` | Allow users to click on each step bar to navigate the form                                    |
| `shouldAnimate`       | `boolean` | `true`  | Animate the incoming step component from right to left                                        |
| `showConnectorLine`   | `boolean` | `true`  | Show the line that connects each step bar in the progress bar                                 |
| `showProgressBar`     | `boolean` | `true`  | Display the progress bar                                                                      |
| `activeStep`          | `number`  | `1`     | Can be used as the default step                                                               |

## With custom classnames

Svelte Wizard styling is very easy to customize for active and inactive states and should be able to fit into your design system easily.

```svelte
<script>
	import { WizardComponent } from 'svelte-wizard';

	let customClassnames = $state({
		activeTitleClass: 'activeTitleClass',
		inactiveTitleClass: 'inactiveTitleClass'
	});
</script>

<WizardComponent {customClassnames}>
	<Step step={1}>
		<StepOne />
	</Step>
</WizardComponent>
```

### Classname props

| Prop                      | Type     | Description                                    |
| ------------------------- | -------- | ---------------------------------------------- |
| `activeTitleClass`        | `string` | CSS class for active/completed step titles     |
| `inactiveTitleClass`      | `string` | CSS class for inactive step titles             |
| `activeBarItemClass`      | `string` | CSS class for active progress items (bar/line) |
| `inactiveBarItemClass`    | `string` | CSS class for inactive progress items          |
| `activeStepNumberClass`   | `string` | CSS class for active/current step number       |
| `inactiveStepNumberClass` | `string` | CSS class for inactive step numbers            |

### How to use

Custom classnames must be globally scoped. Add them in your root stylesheet or wrap selectors in `:global(...)` to scope them per component file.

```css
:global(.activeTitleClass) {
	/* styles */
}
:global(.inactiveTitleClass) {
	/* styles */
}
:global(.activeBarItemClass) {
	/* styles */
}
:global(.inactiveBarItemClass) {
	/* styles */
}
:global(.activeStepNumberClass) {
	/* styles */
}
:global(.inactiveStepNumberClass) {
	/* styles */
}
```

## Advanced usage

This is a different way to render your wizard steps. You can list the steps and their properties in an array and give it to the wizard. You don't need to manage the step counts either.

```svelte
<!-- ParentComponent.svelte -->
<script lang="ts">
	import StepOne from './StepOne.svelte';
	import StepThree from './StepThree.svelte';
	import StepTwo from './StepTwo.svelte';
	import { WizardComponent } from 'svelte-wizard';

	let stepsList = [
		{
			Step: StepOne,
			title: 'Basic'
		},
		{
			Step: StepTwo,
			title: 'Contact'
		},
		{
			Step: StepThree,
			title: 'Social'
		}
	];
</script>

<WizardComponent {stepsList} />
```

### stepsList props

| Prop        | Type                  | Description                                |
| ----------- | --------------------- | ------------------------------------------ |
| `Step`      | `Component<any>`      | The step component to render               |
| `title`     | `string`              | Title of the step                          |
| `Icon`      | `Component<any>`      | Optional icon for the step progress bar    |
| `iconProps` | `Record<string, any>` | Props you can pass into the Icon component |

## State management

Svelte Wizard provides a centralized state across all steps that can be read, updated, and reset from any step. You can access the wizard's state from the parent component if your form submission is placed there.

```svelte
<!-- ParentComponent.svelte -->
<script lang="ts">
	import { WizardComponent } from 'svelte-wizard';

	// you can pass default values here
	let wizardFormState = $state({
		firstName: 'sam',
		email: 'sam@example.com'
	});

	// log the values of state
	$effect(() => console.log($state.snapshot(wizardFormState)));
</script>

<WizardComponent bind:wizardFormState />
```

Otherwise you can also access and update the state from the `<Step />` components.

```svelte
<!-- StepOne.svelte -->
<script>
	import { getWizard } from 'svelte-wizard';

	const wizard = getWizard();
	const { nextStep, updateWizardState, wizardFormState } = wizard;

	let firstName = $state(wizardFormState?.firstName);
	let lastName = $state(wizardFormState?.lastName);

	const handleSubmit = () => {
		updateWizardState('firstName', 'Jane'); // set single key
		updateWizardState({ lastName: 'Doe' }); // merge with existing state object
		updateWizardState({ firstName: 'Jane', lastName: 'Doe' }, { replaceAll: true }); // replace state entirely
		nextStep();
	};
</script>

<input type="text" bind:value={firstName} />
<button onclick={handleSubmit}>Next</button>
```

### `wizardFormState`

`Record<string, any>`

Shared form state object across your wizard's steps.

### `updateWizardState`

`(state: string | Record<string, unknown>, option?: string | { replaceAll: boolean }) => void`

Updates the wizard's state. You can pass a single field string or a key/value object to merge into the existing state. Pass `{ replaceAll: true }` as the second argument to replace the entire state.

## 🤝 Contributing

Pull requests are welcome! If you'd like to raise an issue, add a feature or fix bugs, feel free to fork and submit a PR.

<br />

## ⚖️ Licence

MIT (c) [Sonia Uduma](https://sohnya.netlify.app)
