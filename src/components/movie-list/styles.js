import { css } from 'lit';

export default css`
	.wrapper {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: 2rem;
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.card {
		list-style: none;
	}
`;