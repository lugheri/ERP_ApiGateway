/* eslint-disable @typescript-eslint/no-explicit-any */
export interface ICacheRepository {
  get(key: string): Promise<string | null>
  set(key: string, value: string, expired?: number): Promise<boolean>
  setMultiple(
    keysValues: { key: string; value: string; expire?: number }[],
  ): Promise<boolean>
  scanKey(prefix: string): Promise<{
    keys: any[]
    values: any[]
  }>
  fetchFirstNKeys(pattern: string, limit: number): Promise<any[]>
  delete(key: string): Promise<boolean>
  deleteKeysByPrefix(prefix: string): Promise<boolean>
  deleteAll(): Promise<boolean>
  // List Methods
  InsertList(
    key: string,
    value: string[],
    method: 'lpush' | 'rpush',
  ): Promise<boolean>
  getList(key: string, start: number, stop: number): Promise<string[]>
  totalList(key: string): Promise<number>
  removeItemList(key: string, method: 'rpop' | 'lpop'): Promise<string | null>
  removeItemListByValue(key: string, value: string): Promise<boolean>
}
