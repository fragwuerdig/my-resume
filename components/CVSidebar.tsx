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
    className?: string
}

export function CVSidebar({
    name,
    title,
    imageSrc,
    socials = [],
    skillsTitle = "Skills",
    skillsByCategory = { language: [], techStack: [], devops: [] },
    className = "",
}: CVSidebarProps) {
    const hasSkills =
        skillsByCategory.language.length > 0 ||
        skillsByCategory.techStack.length > 0 ||
        skillsByCategory.devops.length > 0

    return (
        <aside className={`bg-surface-alt p-6 md:p-8 ${className}`}>
            <div className="sticky-sidebar py-8">
                <ProfileCard
                    name={name}
                    title={title}
                    imageSrc={imageSrc}
                    socials={socials}
                />
                
                {/* Additional sidebar content can go here */}
                <div className="mt-8 pt-8 border-t border-border">
                    <h3 className="section-title text-center">{skillsTitle}</h3>
                    {hasSkills && (
                        <div className="mt-4 space-y-6">
                            {skillsByCategory.language.length > 0 && (
                                <div className="pt-1">
                                    <p className="text-caption text-center mb-3">Languages</p>
                                    <div className="flex flex-wrap justify-center gap-2">
                                        {skillsByCategory.language.map((skill) => (
                                            <Badge key={`language-${skill}`} variant="outline">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {skillsByCategory.techStack.length > 0 && (
                                <div className="pt-4 border-t border-border">
                                    <p className="text-caption text-center mb-3">Stacks & Frameworks</p>
                                    <div className="flex flex-wrap justify-center gap-2">
                                        {skillsByCategory.techStack.map((skill) => (
                                            <Badge key={`techstack-${skill}`} variant="outline">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {skillsByCategory.devops.length > 0 && (
                                <div className="pt-4 border-t border-border">
                                    <p className="text-caption text-center mb-3">Devops & Systems</p>
                                    <div className="flex flex-wrap justify-center gap-2">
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
        </aside>
    )
}
