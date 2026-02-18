
import { HeaderNav } from "@/components/HeaderNav"
import { LanguageToggle, type Language, ThemeToggle } from "@/components/ui"

export interface NavLink {
    href: string,
    display: string
}

export interface HeaderProps {
    navLinks: NavLink[],
    currentLanguage: Language,
}

export function Header({ navLinks, currentLanguage }:HeaderProps) {

    return (
        <header className="w-full border-b border-border bg-surface sticky top-0 z-50">
            <div className="container-main flex items-center justify-between py-4">
                <HeaderNav navLinks={navLinks} />
                <div className="flex items-center gap-3">
                    <LanguageToggle defaultLanguage={currentLanguage} />
                    <ThemeToggle />
                </div>
            </div>
        </header>
    )

}
