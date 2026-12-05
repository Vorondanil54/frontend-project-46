import StylishFormatter from './StylishFormatter.js'
import PlainFormatter from './PlainFormatter.js'

export default class FormatterFactory {
	static create(formatName) {
		switch (formatName) {
			case 'stylish':
				return new StylishFormatter()
			case 'plain':
				return new PlainFormatter()
			default:
				throw new Error(`Unknown format: ${formatName}`)
		}
	}
}
