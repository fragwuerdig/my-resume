"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui"

export interface PrintCVButtonProps {
  label: string
  iconOnly?: boolean
  className?: string
}

export function PrintCVButton({ label, iconOnly = false, className = "" }: PrintCVButtonProps) {
  const [isPrinting, setIsPrinting] = useState(false)

  useEffect(() => {
    const onBeforePrint = () => setIsPrinting(true)
    const onAfterPrint = () => setIsPrinting(false)

    window.addEventListener("beforeprint", onBeforePrint)
    window.addEventListener("afterprint", onAfterPrint)

    return () => {
      window.removeEventListener("beforeprint", onBeforePrint)
      window.removeEventListener("afterprint", onAfterPrint)
    }
  }, [])

  if (isPrinting) {
    return null
  }

  const handlePrint = () => {
    // Remove trigger from DOM first so the print snapshot never captures it.
    setIsPrinting(true)
    window.setTimeout(() => {
      window.print()
    }, 0)
  }

  if (iconOnly) {
    return (
      <Button
        type="button"
        variant="primary"
        size="sm"
        className={`!w-11 !h-11 !p-0 !rounded-full aspect-square shrink-0 inline-flex items-center justify-center shadow-card border border-accent text-white ${className}`}
        onClick={handlePrint}
      >
        <span className="sr-only">{label}</span>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 8V4h10v4M7 14h10M8 14v6h8v-6M5 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-1" />
        </svg>
      </Button>
    )
  }

  return (
    <Button
      type="button"
      variant="secondary"
      className={className}
      onClick={handlePrint}
    >
      {label}
    </Button>
  )
}
