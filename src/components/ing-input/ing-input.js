import componentStyles from './styles';

import { LionInput } from '@lion/ui/input.js';

export class IngInput extends LionInput {
	static get is() {
		return 'ing-input';
	}

	static get styles() {
		return [super.styles, componentStyles];
	}
}
