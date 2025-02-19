import { rollupPluginHTML as html } from '@web/rollup-plugin-html'
import copy from 'rollup-plugin-copy'
import { createTransform } from 'rollup-copy-transform-css'
import resolve from '@rollup/plugin-node-resolve'
import terser from '@rollup/plugin-terser'

export default {
	input: 'src/index.html',
	output: {
		dir: 'build',
	},
	plugins: [
		html({
			minify: true,
			extractAssets: false,
		}),
		copy({
			targets: [
				{
					src: 'src/styles.css',
					dest: 'build',
					transform: createTransform({ minify: true }),
				},
				{ src: 'src/assets', dest: 'build' },
			],
		}),
		resolve(),
		terser({
			ecma: 2021,
			module: true,
			warnings: true,
		}),
	],
}
