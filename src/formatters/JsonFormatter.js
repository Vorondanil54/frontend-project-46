export default class JsonFormatter {
	format(diff) {
		return JSON.stringify(diff, null, 2)
	}
}
