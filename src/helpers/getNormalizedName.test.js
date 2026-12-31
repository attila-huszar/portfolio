import { describe, expect, it } from 'vitest'
import { getNormalizedName } from './getNormalizedName'

describe('getNormalizedName', () => {
  it('lowercases the name', () => {
    expect(getNormalizedName('Attila')).toBe('attila')
  })

  it('removes diacritics', () => {
    expect(getNormalizedName('Huszár')).toBe('huszar')
  })
})
