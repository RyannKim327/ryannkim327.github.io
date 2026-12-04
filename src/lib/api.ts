import axios from "axios"

const URL = "https://portfolio-backend-pi-nine.vercel.app"

const client = axios.create({
  baseURL: URL,
  withCredentials: true,
})

export async function get<T>(
  endpoint: string,
  params?: Record<string, unknown>,
  attempt = 0,
): Promise<T | null> {
  try {
    const { data } = await client.get(endpoint, { params })
    return (data && typeof data === "object" && "data" in data
      ? data.data
      : data) as T
  } catch (error) {
    if (attempt < 2) {
      await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)))
      return get<T>(endpoint, params, attempt + 1)
    }
    console.error(`GET ${endpoint} failed`, error)
    return null
  }
}

export interface AdminResult<T = unknown> {
  error?: string
  message?: string
  data?: T
  code?: string
  time?: number
  status?: number
  pages?: number
  count?: number
  [key: string]: unknown
}

function normalizeResult<T>(data: unknown, _status: number): AdminResult<T> {
  if (Array.isArray(data)) {
    return { message: "Data fetched", data: data as T }
  }
  if (data && typeof data === "object") {
    return {
      message: "Data fetched",
      ...(data as Record<string, unknown>),
    }
  }
  return { message: "Data fetched", data: data as T }
}

function errorResult<T>(error: unknown): AdminResult<T> {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? 500
    const data = error.response?.data
    if (data && typeof data === "object" && "error" in data) {
      return { error: String((data as { error: unknown }).error), status }
    }
    return { error: error.message || "Request failed", status }
  }
  return {
    error: error instanceof Error ? error.message : String(error),
    status: 500,
  }
}

export async function getResponse<T>(
  endpoint: string,
  params?: Record<string, unknown>,
  attempt = 0,
): Promise<AdminResult<T>> {
  try {
    const { data, status } = await client.get(endpoint, { params })
    return normalizeResult<T>(data, status)
  } catch (error) {
    if (attempt < 2) {
      await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)))
      return getResponse<T>(endpoint, params, attempt + 1)
    }
    console.error(`GET ${endpoint} failed`, error)
    return errorResult<T>(error)
  }
}

export async function post<T>(
  endpoint: string,
  body?: unknown,
  params?: Record<string, unknown>,
): Promise<AdminResult<T>> {
  try {
    const { data, status } = await client.post(endpoint, body, {
      params,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    })
    return normalizeResult<T>(data, status)
  } catch (error) {
    return errorResult<T>(error)
  }
}

async function adminRequest<T>(
  method: "get" | "post" | "put",
  endpoint: string,
  code: string,
  body?: unknown,
  params?: Record<string, unknown>,
  multipart = false,
): Promise<AdminResult<T>> {
  if (!code.trim()) {
    return { error: "Admin session is missing. Please log in again." }
  }

  try {
    const { data, status } = await client.request({
      method,
      url: endpoint,
      data: body,
      params,
      headers: multipart
        ? { "X-API-Key": code }
        : {
            Accept: "application/json",
            "Content-Type": "application/json",
            "X-API-Key": code,
          },
    })
    return normalizeResult<T>(data, status)
  } catch (error) {
    return errorResult<T>(error)
  }
}

export async function login(key: string): Promise<AdminResult> {
  try {
    await client.get("set-cookie")
  } catch {
    // Continue: the API may already have a valid session.
  }

  try {
    const { data, status } = await client.post(
      "admin",
      { key },
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      },
    )
    return normalizeResult(data, status)
  } catch (error) {
    return errorResult(error)
  }
}

export function adminGet<T>(
  endpoint: string,
  code: string,
  params?: Record<string, unknown>,
) {
  return adminRequest<T>("get", endpoint, code, undefined, params)
}

export function adminPost<T>(endpoint: string, code: string, body?: unknown) {
  return adminRequest<T>("post", endpoint, code, body)
}

export function adminPut<T>(endpoint: string, code: string, body?: unknown) {
  return adminRequest<T>("put", endpoint, code, body)
}

export function adminPostMultipart<T>(
  endpoint: string,
  code: string,
  formData: FormData,
) {
  return adminRequest<T>("post", endpoint, code, formData, undefined, true)
}

export function retrieval(
  endpoint: string,
  params?: Record<string, unknown>,
): string {
  const target = endpoint.startsWith("/") ? endpoint : `/${endpoint}`
  const search = new URLSearchParams()

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null) {
        search.append(key, String(value))
      }
    }
  }

  const query = search.toString()
  return `${URL}${target}${query ? `?${query}` : ""}`
}
