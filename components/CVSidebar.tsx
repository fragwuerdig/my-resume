import { Badge, ProfileCard, Social } from "@/components/ui"

export interface CVSidebarProps {
    name: string
    title?: string
    imageSrc?: string
    socials?: Social[]
    skillsTitle?: string
    skills?: string[]
    className?: string
}

export function CVSidebar({
    name,
    title,
    imageSrc,
    socials = [],
    skillsTitle = "Skills",
    skills = [],
    className = "",
}: CVSidebarProps) {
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
                    {skills.length > 0 && (
                        <div className="mt-4 flex flex-wrap justify-center gap-2">
                            {skills.map((skill) => (
                                <Badge key={skill} variant="outline">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </aside>
    )
}
