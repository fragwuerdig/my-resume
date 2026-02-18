"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { NavLink } from "@/components/Header"

export interface HeaderNavProps {
    navLinks: NavLink[]
}

export function HeaderNav({ navLinks }: HeaderNavProps) {
    
    const pathname = usePathname()
    
    const normalizePath = (value: string) => {
        if (value === "/") return "/"
        return value.replace(/\/+$/, "")
    }

    return (
        <nav className="flex items-center gap-1 md:gap-2">
            {navLinks.map((link) => {
                const currentPath = normalizePath(pathname)
                const linkPath = normalizePath(link.href)
                const isActive =
                    currentPath === linkPath ||
                    (linkPath !== "/" && currentPath.startsWith(`${linkPath}/`))

                return (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`relative px-3 py-2 text-sm uppercase tracking-widest font-medium transition-colors duration-200 rounded-lg ${
                            isActive 
                                ? 'text-accent bg-accent-light' 
                                : 'text-text-secondary hover:text-text-primary hover:bg-surface-alt'
                        }`}
                    >
                        {link.display}
                    </Link>
                )
            })}
        </nav>
    )
}
