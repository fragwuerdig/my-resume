export interface BadgeProps {
  children: React.ReactNode
  variant?: "default" | "outline"
  className?: string
}

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  const baseClasses = "inline-flex items-center px-3 py-1 text-sm font-medium rounded-full transition-colors"
  
  const variantClasses = {
    default: "bg-accent-light text-accent",
    outline: "bg-transparent border border-accent text-accent",
  }

  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  )
}
