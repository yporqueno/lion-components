import { LitElement, html } from 'lit';
import componentStyles from './styles';

export class DetailView extends LitElement {
	static get is() {
		return 'detail-view';
	}

	static get styles() {
		return [componentStyles];
	}

	static get properties() {
		return {
			id: {
				type: String
			}
		}
	}

	constructor() {
		super();

		this.id = undefined;
	}

	render() {
		return html`
			<h1>Detail: ${ this.id }</h1>
		`;
	}
}
