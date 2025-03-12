import { css, html, LitElement } from 'lit'

export class LinkElement extends LitElement {
	static styles = css`
		a {
			display: flex;
			align-items: center;
			gap: 20px;
			box-sizing: border-box;
			background-color: rgba(255,255,255,0.2);
			padding: 4px 20px;
			min-height: 56px;
			width: 100%;
			border-radius: 2px;
			border: 1px solid rgba(255,255,255,0.2);
			transition: box-shadow 0.3s;
			color: #FFF;
			text-decoration: none;
			box-shadow: 3px 5px 12px rgba(0,0,0,0.1);
		}
		a:hover {
			box-shadow: none;
		}

		img {
			height: 16px;
			filter: invert();
		}

		.link-text {
			flex: 1;
			overflow: hidden;
			font-weight: 200;
			position: relative;
		}
		.link-text__title {
			position: absolute;
			transform: translateX(-100%);
			left: 0;
			font-weight: 500;
			transition: transform 0.3s;
			display: flex;
			top: 0;
			bottom: 0;
			align-items: center;
		}
		.link-text__description {
			transition: opacity 0.3s;
		}
		a:hover .link-text__title {
			transform: translateX(0);
		}
		a:hover .link-text__description {
			opacity: 0;
		}

		@media (prefers-reduced-motion: reduce) {
			.link-text__title, .link-text__description {
				transition: none;
			}
		}
	`

	static properties = {
		title: { type: String },
		description: { type: String },
		link: { type: String },
		icon: { type: String },
	}

	render() {
		return html`
			<a href="${this.link}">
				<img src="${this.icon}" alt="${this.title}-icon">
				<span class="link-text">
					<span class="link-text__title">${this.title}</span>
					<span class="link-text__description">${this.description}</span>
				</span>
				<img src="assets/images/chevron-right.svg" alt="chevron-icon">
			</a>
		`
	}
}

window.customElements.define('link-element', LinkElement)
