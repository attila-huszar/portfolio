import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchPortfolioInfo } from './fetchPortfolioInfo'

describe('fetchPortfolioInfo', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns the parsed JSON response', async () => {
    const data = { firstName: 'Attila' }
    const fetchMock = vi.fn().mockResolvedValue({
      json: () => Promise.resolve(data),
    })
    vi.stubGlobal('fetch', fetchMock)

    await expect(fetchPortfolioInfo()).resolves.toEqual(data)
    expect(fetchMock).toHaveBeenCalledOnce()
  })

  it('throws a descriptive error when the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network down')))

    await expect(fetchPortfolioInfo()).rejects.toThrow(
      'Failed to fetch portfolio info',
    )
  })
})
