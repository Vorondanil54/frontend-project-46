import StylishFormatter from './StylishFormatter.js'
import PlainFormatter from './PlainFormatter.js'
import JsonFormatter from './JsonFormatter.js'

export default class FormatterFactory {
	static create(formatName) {
		switch (formatName) {
			case 'stylish':
				return new StylishFormatter()
			case 'plain':
				return new PlainFormatter()
			case 'json':
				return new JsonFormatter()
			default:
				throw new Error(`Unknown format: ${formatName}`)
		}
	}
}
