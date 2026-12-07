import _ from 'lodash'

import { styleText } from 'node:util'

const formatValue = (value) => {
	if (_.isPlainObject(value)) {
		return '[complex value]'
	}
	if (typeof value === 'string') {
		return `'${value}'`
	}

	return String(value)
}

//const mapping = {
//	nested: (node) => `Property '${node}' was added with value: [complex value]`,
//	added: (node, value) => `Property '${node} was added with value: ${value}'`,
//	deleted: (node) => `Property '${node}' was removed`,
//	changed: (node, oldVal, newVal) => `Property '${node}' was updated. From '${oldVal}' to '${newVal}'`
//}

export default class PlainFormatter {
	format(diff) {
		const iter = (nodes, ancestors) => {
			const lines = nodes.flatMap((node) => {
				const propertyPath = [...ancestors, node.key].join('.')

				switch (node.type) {
					case 'nested':
						return iter(node.children, [...ancestors, node.key])
					case 'added':
						return `Property ${styleText('bold', `'${propertyPath}'`)} was ${styleText(['green', 'bold'], 'added')} with value: ${styleText('greenBright', `${formatValue(node.value)}`)}`
					case 'deleted':
						return `Property ${styleText('bold', `'${propertyPath}'`)} was ${styleText(['red', 'bold'], 'removed')}`
					case 'changed':
						return `Property ${styleText('bold', `'${propertyPath}'`)} was ${styleText(['yellow', 'bold'], 'updated.')} From ${styleText('yellowBright', `${formatValue(node.oldValue)}`)} to ${styleText('yellowBright', `${formatValue(node.newValue)}`)}`
					case 'unchanged':
						return []
					default:
						throw new Error(`Unknown node type: ${node.type}`)
				}
			})

			return lines.join('\n')
		}

		return iter(diff, [])
	}
}
