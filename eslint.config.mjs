import globals from 'globals'
import pluginJs from '@eslint/js'

import stylistic from '@stylistic/eslint-plugin'
import html from '@html-eslint/eslint-plugin'
import wc from 'eslint-plugin-wc'
import lit from 'eslint-plugin-lit'

/** @type {import('eslint').Linter.Config[]} */
export default [
	{
		ignores: ['node_modules/', 'build/'],
	},
	{ languageOptions: { globals: globals.browser } },
	pluginJs.configs.recommended,
	stylistic.configs.customize({
		flat: true,
		indent: 'tab',
	}),
	{
		...html.configs['flat/recommended'],
		files: ['**/*.html'],
		rules: {
			...html.configs['flat/recommended'].rules,
			'@html-eslint/indent': ['error', 'tab'],
			'@html-eslint/use-baseline': 'off',
		},
	},
	{
		plugins: {
			'@html-eslint': html,
		},
		rules: {
			...html.configs['flat/recommended'].rules,
			'@html-eslint/indent': ['error', 'tab'],
			'@html-eslint/use-baseline': 'off',
		},
	},
	wc.configs['flat/best-practice'],
	lit.configs['flat/recommended'],
]
