import _ from 'lodash'

import { styleText } from 'node:util'

const getIndent = (depth, spaces = 4) => ' '.repeat(depth * spaces - 2)
const getBracketIndent = (depth, spaces = 4) => ' '.repeat((depth - 1) * spaces)

const stringify = (value, depth) => {
	if (!_.isPlainObject(value)) {
		return `${value}`
	}

	const indent = getIndent(depth)
	const bracketIndent = getBracketIndent(depth)
	const lines = Object.entries(value).map(
		([key, val]) => `${indent}  ${key}: ${stringify(val, depth + 1)}`
	)

	return `{\n${lines.join('\n')}\n${bracketIndent}}`
}

//const mapping = {
//	nested: (node) => `${indent}  ${node.key}: ${iter(node.children, depth + 1)}`,
//	added: (node) => `${indent}${styleText(['green', 'bold'], '+')} ${styleText('greenBright', `${node.key}: ${stringify(node.value, depth + 1)}`)}`,
//	deleted: (node) => `${indent}${styleText(['red', 'bold'], '-')} ${styleText('redBright', `${node.key}: ${stringify(node.value, depth + 1)}`)}`,
//	unchanged: (node) => `${indent}  ${node.key}: ${stringify(node.value, depth + 1)}`,
//	changed: (node) => [
//		`${indent}${styleText(['red', 'bold'], '-')} ${styleText('yellow', `${node.key}:`)} ${styleText('redBright', `${stringify(node.oldValue, depth + 1)}`)}`,
//		`${indent}${styleText(['green', 'bold'], '+')} ${styleText('yellow', `${node.key}:`)} ${styleText('greenBright', `${stringify(node.newValue, depth + 1)}`)}`
//	].join('\n')
//}

export default class StylishFormatter {
	format(diff) {
		const iter = (nodes, depth) => {
			const indent = getIndent(depth)
			const bracketIndent = getBracketIndent(depth)

			const lines = nodes.map((node) => {
				switch (node.type) {
					case 'nested':
						return `${indent}  ${node.key}: ${iter(node.children, depth + 1)}`
					case 'added':
						return `${indent}${styleText(['green', 'bold'], '+')} ${styleText('greenBright', `${node.key}: ${stringify(node.value, depth + 1)}`)}`
					case 'deleted':
						return `${indent}${styleText(['red', 'bold'], '-')} ${styleText('redBright', `${node.key}: ${stringify(node.value, depth + 1)}`)}`
					case 'unchanged':
						return `${indent}  ${node.key}: ${stringify(node.value, depth + 1)}`
					case 'changed':
						return [
							`${indent}${styleText(['red', 'bold'], '-')} ${styleText('yellow', `${node.key}:`)} ${styleText('redBright', `${stringify(node.oldValue, depth + 1)}`)}`,
							`${indent}${styleText(['green', 'bold'], '+')} ${styleText('yellow', `${node.key}:`)} ${styleText('greenBright', `${stringify(node.newValue, depth + 1)}`)}`
						].join('\n')
					default:
						throw new Error(`Unknown node type: ${node.type}`)
				}
			})

			return `{\n${lines.join('\n')}\n${bracketIndent}}`
		}

		return iter(diff, 1)
	}
}
