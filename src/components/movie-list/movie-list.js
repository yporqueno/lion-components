import { LitElement, html, nothing } from 'lit';
import componentStyles from './styles';

export class MovieList extends LitElement {
	static get is() {
		return 'movie-list';
	}

	static get styles() {
		return [componentStyles];
	}

	static get properties() {
		return {
			movies: {
				type: Object,
				attribute: false,
			},
		};
	}

	constructor() {
		super();

		this.movies = undefined;
	}

	__movieTemplate({ name, url, picture, summary }) {
		return html`
			<li class="card">
				<movie-card
					name=${ name }
					picture=${ picture }
					summary=${ summary }
					url=${ url }
				>
				</movie-card>
			</li>
		`;
	}

	get _moviesTemplate() {
		return html`
			<ul class="wrapper">
				${ this.movies.map(this.__movieTemplate) }
			</ul>
		`;
	}

	render() {
		return html`
			${ this.movies ? this._moviesTemplate : nothing }
		`;
	}
}
