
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
        <header className="w-full bg-surface sticky top-0 z-50 border-b border-border">
            <div className="container-main flex items-stretch justify-between">
                <HeaderNav navLinks={navLinks} />
                <div className="flex items-center gap-3">
                    <LanguageToggle defaultLanguage={currentLanguage} />
                    <ThemeToggle />
                </div>
            </div>
        </header>
    )

}
