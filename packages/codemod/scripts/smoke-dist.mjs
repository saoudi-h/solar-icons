import assert from 'node:assert/strict'

import { renameIcon } from '../dist/index.mjs'

const cases = new Map([
    ['FigmaFile', 'FilePenTool'],
    ['FileFigma', 'FilePenTool'],
    ['Figma', 'PenTool'],
    ['MinimalisticFigmaFile', 'MinimalisticFilePenTool'],
    ['MinimalisticFileFigma', 'MinimalisticFilePenTool'],
])

for (const [input, expected] of cases) {
    assert.equal(renameIcon(input), expected)
}

console.log(`Built codemod smoke test passed (${cases.size} rename cases).`)
