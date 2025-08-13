/* eslint-disable @typescript-eslint/no-explicit-any */

import { redis } from '@/shared/libs/redis'
import { ICacheRepository } from '../interface/icache.repository'

export class RedisCacheRepository implements ICacheRepository {
  async get(key: string): Promise<string | null> {
    const cachedData = await redis.get(key)
    return cachedData
  }

  async set(key: string, value: string, expire?: number): Promise<boolean> {
    try {
      expire
        ? await redis.set(key, value, 'EX', expire)
        : await redis.set(key, value)
      return true
    } catch (e) {
      console.error('Redis Set Error', e)
      return false
    }
  }

  async setMultiple(
    keysValues: { key: string; value: string; expire?: number }[],
  ): Promise<boolean> {
    try {
      const pipeline = redis.pipeline()
      keysValues.forEach(({ key, value, expire }) => {
        if (expire) {
          pipeline.set(key, value, 'EX', expire)
        } else {
          pipeline.set(key, value)
        }
      })
      await pipeline.exec()
      return true
    } catch (e) {
      console.error('Redis Set Multiple Error', e)
      return false
    }
  }

  async scanKey(prefix: string): Promise<{
    keys: string[]
    values: any[]
  }> {
    let cursor = '0'
    const keys: any[] = []
    const values: any[] = []

    // Use SCAN to find all keys matching the pattern
    do {
      const result = await redis.scan(cursor, 'MATCH', `${prefix}*`)
      cursor = result[0]
      keys.push(...result[1])
    } while (cursor !== '0')

    if (keys.length > 0) {
      // Use MGET to get all the values of the found keys
      const retrievedValues = await redis.mget(...keys)
      retrievedValues.forEach((value, index) => {
        if (value !== null) {
          try {
            values.push(JSON.parse(value))
          } catch (error) {
            console.error(`Error parsing JSON for key ${keys[index]}:`, error)
          }
        }
      })

      values.push(...retrievedValues)
    }

    return { keys, values }
  }

  async fetchFirstNKeys(pattern: string, limit: number): Promise<any[]> {
    let cursor = '0'
    let keys: any[] = []
    do {
      const [nextCursor, results] = await redis.scan(
        cursor,
        'MATCH',
        `${pattern}*`,
        'COUNT',
        1000,
      )
      cursor = nextCursor
      keys = keys.concat(results)

      if (keys.length >= limit) {
        return keys.slice(0, limit) // Retorna as primeiras 100 chaves encontradas
      }
    } while (cursor !== '0')
    return keys
  }

  async delete(key: string): Promise<boolean> {
    try {
      await redis.del(key)
      return true
    } catch (e) {
      console.error('Redis Del Error', e)
      return false
    }
  }

  async deleteKeysByPrefix(prefix: string): Promise<boolean> {
    try {
      let cursor = '0'
      const keysToDelete: string[] = []

      // Use SCAN para encontrar as chaves
      do {
        const result = await redis.scan(
          cursor,
          'MATCH',
          `${prefix}*`,
          'COUNT',
          100,
        )
        cursor = result[0]
        const keys = result[1]
        keysToDelete.push(...keys)
      } while (cursor !== '0')

      if (keysToDelete.length > 0) {
        await redis.del(...keysToDelete)
      }
      return true
    } catch (e) {
      console.error('Redis Del by prefix Error', e)
      return false
    }
  }

  async deleteAll(): Promise<boolean> {
    try {
      await redis.flushdb()
      return true
    } catch (e) {
      console.error('Redis Set Error', e)
      return false
    }
  }

  // List Methods
  async InsertList(
    key: string,
    value: string[],
    method: 'lpush' | 'rpush',
  ): Promise<boolean> {
    try {
      await redis[method](key, ...value)
      return true
    } catch (e) {
      console.error('Redis InsertList Error', e)
      return false
    }
  }

  async getList(key: string, start: number, stop: number): Promise<string[]> {
    try {
      const values = await redis.lrange(key, start, stop)
      return values
    } catch (e) {
      console.error('Redis getList Error', e)
      return []
    }
  }

  async totalList(key: string): Promise<number> {
    try {
      const length = await redis.llen(key)
      return length
    } catch (e) {
      console.error('Redis removeItemList Error', e)
      return 0
    }
  }

  async removeItemListByValue(key: string, value: string): Promise<boolean> {
    try {
      await redis.lrem(key, 0, value)
      return true
    } catch (e) {
      console.error('Redis removeItemListByValue Error', e)
      return false
    }
  }

  async removeItemList(
    key: string,
    method: 'rpop' | 'lpop',
  ): Promise<string | null> {
    try {
      const value = await redis[method](key)
      return value
    } catch (e) {
      console.error('Redis removeItemList Error', e)
      return null
    }
  }
}
