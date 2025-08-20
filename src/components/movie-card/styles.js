import { css } from 'lit';

export default css`
	article {
		box-sizing: border-box;
		height: 100%;
		border-radius: 0.5rem;
		background-color: white;
		box-shadow: 2px 2px 6px rgb(0, 0, 0, 0.4);
		padding: 1rem;
	}

	.picture {
		width: 100%;
   		height: auto;
	}

	.summary {
		-webkit-line-clamp: 8;
		-webkit-box-orient: vertical;
		display: -webkit-box;
		overflow: hidden;
		margin-bottom: 1rem;
	}

	.url {
		overflow-wrap: break-word;
		color: #999;
	}
`;