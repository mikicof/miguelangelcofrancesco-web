import { css, html, LitElement } from 'lit'

export class HeadElement extends LitElement {
	static styles = css`
		:host {
			color: #FFF;
		}

		img {
			filter: drop-shadow(3px 5px 2px rgba(255, 255, 255, 0.4)) invert();
			width: 140px;

			@media (min-width: 768px) {
				width: 220px;
			}
		}

		h1 {
			font-size: 1.4rem;
			font-weight: 200;
			text-shadow: 3px 2px 2px rgba(0, 0, 0, 0.4);

			@media (min-width: 768px) {
				font-size: 1.8rem;
			}
		}

		p {
			font-weight: 200;
			padding: 20px;
			box-shadow: 3px 5px 12px rgba(0,0,0,0.1) inset;
			background-color: rgba(0,0,0,0.03);
		}
	`

	render() {
		return html`
			<img alt="logo" src="../assets/images/logo.svg#logo">
			<h1>Miguel Ángel Cofrancesco</h1>
			<p>
				Arquitecto de software principalmente.<br>
				Enganchao a la tecnología en general.<br>
				Dame un teclado, un pelacables o una llave de vaso y ya me apaño yo.
			</p>
		`
	}
}

window.customElements.define('head-element', HeadElement)
