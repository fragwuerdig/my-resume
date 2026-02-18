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
        <nav className="flex items-stretch gap-4 md:gap-6">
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
                        className={`relative flex items-center px-1 text-sm uppercase tracking-widest font-medium transition-colors duration-200 ${
                            isActive 
                                ? 'text-accent' 
                                : 'text-text-secondary hover:text-text-primary'
                        }`}
                        style={{ paddingTop: '1.25rem', paddingBottom: '1.25rem' }}
                    >
                        {link.display}
                        {/* Underline - positioned to overlap header border */}
                        <span 
                            className={`absolute left-0 right-0 h-[3px] transition-colors duration-200 ${
                                isActive ? 'bg-accent' : 'bg-transparent'
                            }`}
                            style={{ bottom: '-1px' }}
                        />
                    </Link>
                )
            })}
        </nav>
    )
}
