import { LitElement, html, nothing } from 'lit';
import componentStyles from './styles';
import { getAllMovies, getMoviesByName } from '../../services';

import '@lion/ui/define/lion-button.js';
import '@lion/ui/define/lion-dialog.js';

import '../../components/ing-input';

export class HomeView extends LitElement {
	static get is() {
		return 'home-view';
	}

	static get styles() {
		return [componentStyles];
	}

	static get properties() {
		return {
			_movies: {
				state: true
			}
		}
	}

	constructor() {
		super();

		this._movies = undefined;
	}

	async __onClick() {
		const result = await getAllMovies();
		this._movies = result;
	}

	async __filterMovies(hash) {
		const result = await getMoviesByName(hash);
		this._movies = result;
	}

	_onSearchInput(event) {
		this.__filterMovies(event.target.value);
	}

	get _buttonTemplate() {
		return html`
			<lion-button
				@click="${ this.__onClick }"
			>
				Get all movies
			</lion-button>
		`;
	}

	get _dialogTemplate() {
		return html`
			<lion-dialog>
				<button slot="invoker">Click me to open dialog</button>
				<div slot="content" class="demo-dialog-content">
					Hello! You can close this dialog here:
					<button
						class="demo-dialog-content__close-button"
						@click="${e => e.target.dispatchEvent(new Event('close-overlay', { bubbles: true }))}"
					>
						⨯
					</button>
				</div>
			</lion-dialog>
		`;
	}

	get _inputTemplate() {
		return html`
			<ing-input
				label="Buscar..."
				help-text="Escribe el nombre de la película a buscar..."
				@input="${ this._onSearchInput }"
			></ing-input>
		`;
	}

	get _moviesTemplate() {
		return html`
			<movie-list
				.movies=${ this._movies }
			>
			</movie-list>
		`;
	}

	render() {
		return html`
			<h1>Home</h1>

			${ this._buttonTemplate }
			${ this._dialogTemplate }
			${ this._inputTemplate }
			${ this._movies ? this._moviesTemplate : nothing }
		`;
	}
}
