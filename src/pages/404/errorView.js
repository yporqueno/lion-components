import { LitElement, html } from 'lit';
import componentStyles from './styles';

export class ErrorView extends LitElement {
	static get is() {
		return 'error-view';
	}

	static get styles() {
		return [componentStyles];
	}

	static get properties() {
		return {
		}
	}

	constructor() {
		super()
	}

	render() {
		return html`
			<h1>Error 404. Page not found</h1>
		`;
	}
}
