import { Badge, ProfileCard, Social } from "@/components/ui"

export interface CategorizedSkills {
    language: string[]
    techStack: string[]
    devops: string[]
}

export interface CVSidebarProps {
    name: string
    title?: string
    imageSrc?: string
    socials?: Social[]
    skillsTitle?: string
    skillsByCategory?: CategorizedSkills
    printProfile?: {
        title: string
        text: string
    }
    className?: string
}

export function CVSidebar({
    name,
    title,
    imageSrc,
    socials = [],
    skillsTitle = "Skills",
    skillsByCategory = { language: [], techStack: [], devops: [] },
    printProfile,
    className = "",
}: CVSidebarProps) {
    const hasSkills =
        skillsByCategory.language.length > 0 ||
        skillsByCategory.techStack.length > 0 ||
        skillsByCategory.devops.length > 0

    return (
        <aside className={`print-cv-cover bg-surface-alt p-6 md:p-8 print:p-4 ${className}`}>
            <div className="sticky-sidebar py-8 print:py-4">
                <ProfileCard
                    name={name}
                    title={title}
                    imageSrc={imageSrc}
                    socials={socials}
                />

                {printProfile && (
                    <div className="hidden print:block mt-4 pt-4 border-t border-border">
                        <h3 className="section-title text-center">{printProfile.title}</h3>
                        <p className="text-body-sm leading-relaxed text-center">{printProfile.text}</p>
                    </div>
                )}
                
                {/* Additional sidebar content can go here */}
                <div className="mt-4 pt-4 md:mt-8 md:pt-8 border-t border-border print:mt-3 print:pt-3">
                    <div className="print-skill-block">
                        <h3 className="section-title text-center print-avoid-break-after">{skillsTitle}</h3>
                        {hasSkills && (
                            <div className="mt-4 space-y-6 print:mt-2 print-skill-categories print:space-y-0 print:grid print:grid-cols-3 print:gap-2">
                            {skillsByCategory.language.length > 0 && (
                                <div className="pt-1 print:pt-0 print-keep-together">
                                    <p className="text-caption text-center mb-3 print:mb-1">Languages</p>
                                    <div className="flex flex-wrap justify-center gap-2 print:gap-1">
                                        {skillsByCategory.language.map((skill) => (
                                            <Badge key={`language-${skill}`} variant="outline">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {skillsByCategory.techStack.length > 0 && (
                                <div className="pt-4 border-t border-border print:pt-0 print:border-t-0 print-keep-together">
                                    <p className="text-caption text-center mb-3 print:mb-1">Stacks & Frameworks</p>
                                    <div className="flex flex-wrap justify-center gap-2 print:gap-1">
                                        {skillsByCategory.techStack.map((skill) => (
                                            <Badge key={`techstack-${skill}`} variant="outline">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {skillsByCategory.devops.length > 0 && (
                                <div className="pt-4 border-t border-border print:pt-0 print:border-t-0 print-keep-together">
                                    <p className="text-caption text-center mb-3 print:mb-1">Devops & Systems</p>
                                    <div className="flex flex-wrap justify-center gap-2 print:gap-1">
                                        {skillsByCategory.devops.map((skill) => (
                                            <Badge key={`devops-${skill}`} variant="outline">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </aside>
    )
}
