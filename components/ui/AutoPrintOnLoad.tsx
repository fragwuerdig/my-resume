"use client"

import { useEffect, useRef } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

export function AutoPrintOnLoad() {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  const hasTriggered = useRef(false)

  useEffect(() => {
    if (hasTriggered.current) return
    if (searchParams.get("autoprint") !== "1") return

    hasTriggered.current = true

    const nextParams = new URLSearchParams(searchParams.toString())
    nextParams.delete("autoprint")
    const nextUrl = nextParams.toString() ? `${pathname}?${nextParams.toString()}` : pathname

    let didCleanup = false
    const cleanupUrl = () => {
      if (didCleanup) return
      didCleanup = true
      router.replace(nextUrl, { scroll: false })
    }

    const onAfterPrint = () => {
      cleanupUrl()
    }

    window.addEventListener("afterprint", onAfterPrint, { once: true })

    const printId = window.setTimeout(() => {
      window.print()
    }, 50)

    // Fallback: if browser blocks print dialog, still remove query to avoid loops.
    const fallbackId = window.setTimeout(() => {
      cleanupUrl()
    }, 3000)

    return () => {
      window.clearTimeout(printId)
      window.clearTimeout(fallbackId)
      window.removeEventListener("afterprint", onAfterPrint)
    }
  }, [searchParams, pathname, router])

  return null
}
