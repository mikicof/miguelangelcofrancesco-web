import { html, css, LitElement } from 'lit'

import './link.js'

export class ListElement extends LitElement {
	static styles = css`
		ul {
			list-style-type: none;
			margin: 0;
			padding: 0;
		}

		li {
			margin-block-start: 1em;
			margin-block-end: 1em;
		}
	`

	render() {
		return html`
			<ul>
				<li>
					<link-element
						title="Enviar Email"
						description="Respondo rápidamente al correo electrónico"
						link="mailto:mikicof@mandamelon.com"
						icon="../assets/images/social-icons/mail.svg"
					></link-element>
				</li>
				<li>
					<link-element
						title="Ir a mi perfil en LinkedIn"
						description="Tengo una trayectoria laboral con un montón de años de experiencia a mis espaldas"
						link="https://www.linkedin.com/in/mikicof/"
						icon="../assets/images/social-icons/linkedin.svg"
					></link-element>
				</li>
				<li>
					<link-element
						title="Ir a mi perfil en Github"
						description="Participo en algunos proyectos de software de todo tipo"
						link="https://github.com/mikicof"
						icon="../assets/images/social-icons/github.svg"
					></link-element>
				</li>
				<li>
					<link-element
						title="Ir a mi perfil en Facebook"
						description="De vez en cuando subo chorradas a mis amigos"
						link="https://www.facebook.com/mikicof/"
						icon="../assets/images/social-icons/facebook.svg"
					></link-element>
				</li>
				<li>
					<link-element
						title="Ir a mi perfil en Instagram"
						description="Algunas de estas chorradas también son públicas"
						link="https://www.instagram.com/mikicof/"
						icon="../assets/images/social-icons/instagram.svg"
					></link-element>
				</li>
			</ul>
		`
	}
}

window.customElements.define('list-element', ListElement)
