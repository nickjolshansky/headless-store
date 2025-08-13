import { useRuntimeConfig } from "#app"

export function useStrapiUrl(path: string) {
  const config = useRuntimeConfig()
  const base = (config.public.strapiBaseUrl as string).replace(/\/$/, '')
  const p = path.startsWith('/') ? path : `/${path}`
  return `${base}${p}`
}