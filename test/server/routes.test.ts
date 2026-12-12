import { beforeEach, describe, expect, it, vi } from 'vitest'

import { getRoutePaths, routeRequest } from '@server/routes'
import { getTestRequest, getTestResponse, muteLogger } from '../helpers/apiTest'

const { prismaMock } = vi.hoisted(() => ({
  prismaMock: { $queryRaw: vi.fn() },
}))

vi.mock('@server/shared/prisma.service', () => ({ prismaService: prismaMock }))

const call = async ({
  path,
  method = 'GET',
  query = {},
}: {
  path: string[]
  method?: string
  query?: Record<string, string>
}) => {
  const res = getTestResponse()

  await routeRequest(
    getTestRequest({ method, query: { ...query, path } as never }) as never,
    res as never
  )

  return res
}

beforeEach(() => {
  muteLogger()
  prismaMock.$queryRaw = vi.fn().mockResolvedValue([{ '?column?': 1 }])
})

describe('tabel rute', () => {
  it('TC-84a memasang tiap rute tepat satu kali, tanpa rute platform agent lama', () => {
    const paths = getRoutePaths()

    expect(new Set(paths).size).toBe(paths.length)
    expect(paths).toEqual(['health'])
  })

  it('TC-84e menolak alamat yang tidak terdaftar, termasuk rute agent lama', async () => {
    for (const path of [['v1', 'tidak', 'ada'], ['v1', 'projects'], ['v1', 'agents'], ['v1', 'videos']]) {
      const res = await call({ path })

      expect(res.statusCode).toBe(404)
      expect(res.body.error?.code).toBe('ROUTE_NOT_FOUND')
    }
  })

  it('TC-84g menjawab 405 untuk method yang tidak dilayani rutenya', async () => {
    const res = await call({ path: ['health'], method: 'DELETE' })

    expect(res.statusCode).toBe(405)
    expect(res.body.error?.code).toBe('METHOD_NOT_ALLOWED')
  })
})
