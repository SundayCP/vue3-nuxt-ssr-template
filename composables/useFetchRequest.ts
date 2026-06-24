/** @format */

import { ElMessage } from 'element-plus'
import { useRequestHeaders, useRuntimeConfig } from '#app'
import { ResultEnum } from '@/enums/httpEnum'
import { useUserStore } from '@/stores/modules/user'

type UrlType =
  | string
  | Request
  | Ref<string | Request>
  | (() => string | Request)

export interface RequestOptions {
  method?: string
  params?: any
  headers?: Record<string, string>
  server?: boolean
  isForbiddenErrorPrompt?: boolean
  [key: string]: any
}

function resolveUrl(url: UrlType) {
  if (typeof url === 'function')
    return url()

  if (isRef(url))
    return url.value

  return url
}

function showErrorMessage(message: string, isForbiddenErrorPrompt?: boolean) {
  if (!import.meta.client || !message || isForbiddenErrorPrompt)
    return

  ElMessage({
    message,
    type: 'error',
    plain: true,
  })
}

function getServerErrorMessage(status?: number, statusText = '') {
  switch (status) {
    case 400:
      return statusText
    case 401:
      return statusText || 'Unauthorized'
    case 403:
      return 'Access forbidden'
    case 404:
      return 'Request resource not found'
    case 405:
      return 'Request method not allowed'
    case 408:
      return 'Request timeout'
    case 500:
      return 'Server error, please contact the administrator'
    case 501:
      return 'Request not implemented'
    case 502:
      return 'Network error'
    case 503:
      return 'Service unavailable'
    case 504:
      return 'Network timeout'
    case 505:
      return 'HTTP version is not supported'
    default:
      return statusText
  }
}

function logoutOnClient() {
  if (import.meta.client)
    useUserStore().logout()
}

export function useMyRequest() {
  const request = async (
    url: UrlType,
    params: any,
    opt: RequestOptions = {},
  ) => {
    if (import.meta.server && opt.server === false)
      return undefined

    const runtimeConfig = useRuntimeConfig()
    const baseURL = import.meta.server
      ? runtimeConfig.apiServerBase
      : runtimeConfig.public.apiBase
    const method = (opt.method || 'GET').toUpperCase()
    const serverHeaders = import.meta.server ? useRequestHeaders(['cookie']) : {}
    const headers: Record<string, string> = {
      ...serverHeaders,
      ...opt.headers,
    }
    const userStore = useUserStore()
    const { token } = storeToRefs(userStore)

    if (token.value) {
      headers.Authorization = token.value
      headers['X-Access-Token'] = token.value
    }

    const requestOptions: any = {
      baseURL,
      method,
      headers,
      credentials: 'include',
    }

    if (method === 'GET') {
      requestOptions.params = params
    }
    else if (params instanceof FormData) {
      requestOptions.body = params
    }
    else {
      headers['Content-Type'] = 'application/json'
      requestOptions.body = params
    }

    try {
      const data: any = await $fetch(resolveUrl(url) as string, requestOptions)
      const { code, result, message } = data || {}
      const hasSuccess = data && Reflect.has(data, 'code') && code === ResultEnum.SUCCESS

      if (hasSuccess)
        return result

      if (code === ResultEnum.TIMEOUT) {
        logoutOnClient()
        showErrorMessage('Login timeout, please login again.', opt.isForbiddenErrorPrompt)
      }
      else {
        showErrorMessage(message, opt.isForbiddenErrorPrompt)
      }

      return Promise.reject(data)
    }
    catch (error: any) {
      const response = error?.response
      const message = getServerErrorMessage(response?.status, response?.statusText || error?.message)

      if (response?.status === 401)
        logoutOnClient()

      if (import.meta.client)
        ElMessage.closeAll()

      showErrorMessage(message || 'Sorry, The Data Request Failed', opt.isForbiddenErrorPrompt)
      return Promise.reject(error?.data || response || error)
    }
  }

  return {
    get: (url: UrlType, params?: any, option?: RequestOptions) => {
      return request(url, params, { method: 'GET', ...option })
    },
    post: (url: UrlType, params?: any, option?: RequestOptions) => {
      return request(url, params, { method: 'POST', ...option })
    },
    put: (url: UrlType, params?: any, option?: RequestOptions) => {
      return request(url, params, { method: 'PUT', ...option })
    },
    delete: (url: UrlType, params?: any, option?: RequestOptions) => {
      return request(url, params, { method: 'DELETE', ...option })
    },
  }
}
