import { expect, test } from 'claude-code/testing'

import { appendTo, parseChoices, TLDR_TEXT } from './register'

const BAND = {
  plugin: 'context-bar',
  component: 'AbovePrompt',
  props: {
    hasSurvey: false,
    isCollapsed: false,
    isWorking: false,
    maxRows: 10,
    bodyColumns: 100,
    scroll: { offset: 0, bodyRows: 10 },
    view: {},
  },
} as const

test('the band draws Refine prompt and TLDR on every surface', async $ => {
  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...BAND, surface })

    expect(await ui.find({ type: 'Button', text: /Refine prompt/ })).toBeTruthy()
    expect(await ui.find({ type: 'Button', text: /TLDR/ })).toBeTruthy()
    await ui.unmount()
  }
})

test('TLDR is appended to the end of the box, nothing in it is lost', () => {
  expect(appendTo('', TLDR_TEXT)).toBe(TLDR_TEXT)
  expect(appendTo('  \n', TLDR_TEXT)).toBe(TLDR_TEXT)
  expect(appendTo('My draft\n', TLDR_TEXT)).toBe(`My draft\n\n${TLDR_TEXT}`)
})

test('quick answers are read from the end of an answer', () => {
  const answer = [
    'Here is the answer.',
    '',
    '1. Ship it.',
    '2. Wait a day.',
    '3. Drop it.',
    '',
    '---',
    '',
    '### Plan · 1 open · 3 done',
    '',
    '- [x] Built the band',
    '- [ ] Try it',
  ].join('\n')

  expect(parseChoices(answer)).toEqual(['Ship it.', 'Wait a day.', 'Drop it.'])
  expect(parseChoices('One line, no list.')).toEqual([])
  expect(parseChoices('1. only one\n')).toEqual([])
  expect(parseChoices('1. a\n2. b\n\nAnd more text after.')).toEqual([])
})
