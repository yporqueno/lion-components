import { css } from 'lit';

export default css`
	.form-field__label {
		color: orange;
	}

	.form-field__help-text {
		color: orange;
	}

	::slotted(.form-control) {
		border: 2px solid orange;
	}
`;