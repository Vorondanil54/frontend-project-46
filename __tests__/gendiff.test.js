import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { readFileSync } from 'node:fs'

import { expect, test } from 'vitest'

import genDiff from '../index.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const getFixturePath = (filename) => path.join(__dirname, '__fixtures__', filename)
const readFile = (filename) => readFileSync(filename, 'utf-8')

// Stylish format
test('gendiff flat json - stylish', () => {
	const file1Path = getFixturePath('file1.json')
	const file2Path = getFixturePath('file2.json')

	const expectedFile = getFixturePath('expected_stylish.txt')
	const expected = readFile(expectedFile)

	expect(genDiff(file1Path, file2Path)).toEqual(expected)
})

test('gendiff flat yaml - stylish', () => {
	const file1Path = getFixturePath('file1.yaml')
	const file2Path = getFixturePath('file2.yaml')

	const expectedFile = getFixturePath('expected_stylish.txt')
	const expected = readFile(expectedFile)

	expect(genDiff(file1Path, file2Path)).toEqual(expected)
})

test('gendiff recursive json - stylish', () => {
	const file1Path = getFixturePath('file1Recursive.json')
	const file2Path = getFixturePath('file2Recursive.json')

	const expectedFile = getFixturePath('expected_recursive_stylish.txt')
	const expected = readFile(expectedFile)

	expect(genDiff(file1Path, file2Path)).toEqual(expected)
})

test('gendiff recursive yaml - stylish', () => {
	const file1Path = getFixturePath('file1Recursive.yaml')
	const file2Path = getFixturePath('file2Recursive.yaml')

	const expectedFile = getFixturePath('expected_recursive_stylish.txt')
	const expected = readFile(expectedFile)

	expect(genDiff(file1Path, file2Path)).toEqual(expected)
})

// Plain format
test('gendiff flat json - plain', () => {
	const file1Path = getFixturePath('file1.json')
	const file2Path = getFixturePath('file2.json')

	const expectedFile = getFixturePath('expected_plain.txt')
	const expected = readFile(expectedFile)

	expect(genDiff(file1Path, file2Path, 'plain')).toEqual(expected)
})
test('gendiff flat yaml - plain', () => {
	const file1Path = getFixturePath('file1.yaml')
	const file2Path = getFixturePath('file2.yaml')

	const expectedFile = getFixturePath('expected_plain.txt')
	const expected = readFile(expectedFile)

	expect(genDiff(file1Path, file2Path, 'plain')).toEqual(expected)
})
test('gendiff recursive json - plain', () => {
	const file1Path = getFixturePath('file1Recursive.json')
	const file2Path = getFixturePath('file2Recursive.json')

	const expectedFile = getFixturePath('expected_recursive_plain.txt')
	const expected = readFile(expectedFile)

	expect(genDiff(file1Path, file2Path, 'plain')).toEqual(expected)
})
test('gendiff recursive yaml - plain', () => {
	const file1Path = getFixturePath('file1Recursive.yaml')
	const file2Path = getFixturePath('file2Recursive.yaml')

	const expectedFile = getFixturePath('expected_recursive_plain.txt')
	const expected = readFile(expectedFile)

	expect(genDiff(file1Path, file2Path, 'plain')).toEqual(expected)
})

// JSON format
test('gendiff flat json - json', () => {
	const file1Path = getFixturePath('file1.json')
	const file2Path = getFixturePath('file2.json')

	const result = genDiff(file1Path, file2Path, 'json')

	expect(() => JSON.parse(result)).not.toThrow()
	expect(JSON.parse(result)).toEqual(expect.any(Array))
})
test('gendiff flat yaml - json', () => {
	const file1Path = getFixturePath('file1.yaml')
	const file2Path = getFixturePath('file2.yaml')

	const result = genDiff(file1Path, file2Path, 'json')

	expect(() => JSON.parse(result)).not.toThrow()
	expect(JSON.parse(result)).toEqual(expect.any(Array))
})
test('gendiff recursive json - json', () => {
	const file1Path = getFixturePath('file1Recursive.json')
	const file2Path = getFixturePath('file2Recursive.json')

	const result = genDiff(file1Path, file2Path, 'json')

	expect(() => JSON.parse(result)).not.toThrow()
	expect(JSON.parse(result)).toEqual(expect.any(Array))
})
test('gendiff recursive yaml - json', () => {
	const file1Path = getFixturePath('file1Recursive.yaml')
	const file2Path = getFixturePath('file2Recursive.yaml')

	const result = genDiff(file1Path, file2Path, 'json')

	expect(() => JSON.parse(result)).not.toThrow()
	expect(JSON.parse(result)).toEqual(expect.any(Array))
})
