import { LitElement, html } from 'lit';
import {unsafeHTML} from 'lit/directives/unsafe-html.js';
import componentStyles from './styles';

export class MovieCard extends LitElement {
	static get is() {
		return 'movie-card';
	}

	static get styles() {
		return [componentStyles];
	}

	static get properties() {
		return {
			name: {
				type: String,
				reflect: true,
			},
			picture: {
				type: String,
				reflect: true,
			},
			summary: {
				type: String,
				reflect: true,
			},
			url: {
				type: String,
				reflect: true,
			},
		};
	}

	constructor() {
		super();

		this.name = undefined;
		this.picture = undefined;
		this.summary = undefined;
		this.url = undefined;
	}

	render() {
		return html`
			<article>
				<h2>${ this.name }</h2>
				<img class="picture" src="${ this.picture }" />
				<span class="summary">${ unsafeHTML(this.summary) }</span>
				<a class="url" href="${ this.url }" target="_blank">${ this.url }</a>
			</article>
		`;
	}
}
