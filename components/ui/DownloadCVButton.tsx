"use client"

import { Button } from "@/components/ui"

export interface DownloadCVButtonProps {
  label: string
  className?: string
}

export function DownloadCVButton({ label, className = "" }: DownloadCVButtonProps) {
  const handleClick = () => {
    const printWindow = window.open("/cv", "_blank")
    if (!printWindow) {
      window.location.href = "/cv"
      return
    }

    const timeoutAt = Date.now() + 15000
    const intervalId = window.setInterval(() => {
      if (printWindow.closed) {
        window.clearInterval(intervalId)
        return
      }

      try {
        if (printWindow.document.readyState === "complete") {
          printWindow.document.documentElement.classList.add("print-mode")
          printWindow.focus()
          printWindow.print()
          window.clearInterval(intervalId)
        }
      } catch {
        // Keep polling until same-origin document is fully ready.
      }

      if (Date.now() > timeoutAt) {
        window.clearInterval(intervalId)
      }
    }, 200)
  }

  return (
    <Button type="button" variant="ghost" className={className} onClick={handleClick}>
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      {label}
    </Button>
  )
}
