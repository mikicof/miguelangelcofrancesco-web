import { css, html, LitElement } from 'lit'

import './elements/head.js'
import './elements/list.js'

export class AppElement extends LitElement {
	static styles = css`
		:host {
			width: 100%;
			max-width: 440px;

			@media (min-width: 768px) {
				max-width: 660px;
			}
		}
	`

	render() {
		return html`
			<head-element></head-element>
			<list-element></list-element>
   		`
	}
}

window.customElements.define('app-element', AppElement)
