/* eslint-disable @typescript-eslint/no-explicit-any */

import axios, { AxiosInstance } from 'axios'
import { IHttpClientService } from '../interface/ihttp-client-service'

export class AxiosHttpClient implements IHttpClientService {
  private axiosInstance: AxiosInstance
  private token?: string

  constructor(baseURL: string) {
    this.axiosInstance = axios.create({ baseURL })
    this.axiosInstance.interceptors.request.use(
      (config) => {
        // Exemplo: Adicionar headers dinâmicos
        if (this.token) {
          config.headers.Authorization = this.token
        }
        return config
      },
      (error) => {
        return Promise.reject(error)
      },
    )
  }

  setToken(token: string): void {
    this.token = token
  }

  async get<T>(
    url: string,
    params?: Record<string, unknown>,
  ): Promise<T | undefined> {
    try {
      const response = await this.axiosInstance.get<T>(url, { params })
      return response.data
    } catch (err: any) {
      console.error(
        'Axios error: Url',
        this.axiosInstance.getUri(),
        url,
        err.message,
      )
    }
  }

  async post<T>(
    url: string,
    data?: Record<string, unknown>,
  ): Promise<T | undefined> {
    try {
      const response = await this.axiosInstance.post<T>(url, data)
      return response.data
    } catch (err: any) {
      console.error(
        'Axios error: Url',
        this.axiosInstance.getUri(),
        url,
        err.message,
      )
    }
  }

  async put<T>(
    url: string,
    data?: Record<string, unknown>,
    params?: Record<string, unknown>,
  ): Promise<T | undefined> {
    try {
      const response = await this.axiosInstance.put<T>(url, data, { params })
      return response.data
    } catch (err: any) {
      console.error(
        'Axios error: Url',
        this.axiosInstance.getUri(),
        url,
        err.message,
      )
    }
  }

  async delete<T>(
    url: string,
    params?: Record<string, unknown>,
  ): Promise<T | undefined> {
    try {
      const response = await this.axiosInstance.delete<T>(url, { params })
      return response.data
    } catch (err: any) {
      console.error(
        'Axios error: Url',
        this.axiosInstance.getUri(),
        url,
        err.message,
      )
    }
  }
}
