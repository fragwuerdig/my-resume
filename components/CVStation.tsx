
import { Badge } from "@/components/ui";

export interface CVStationProps {
    title: string
    where: string
    from: string
    to?: string
    bullets: string[]
    skills?: string[]
    isLast?: boolean
    presentLabel?: string
}

export function CVStation({
    title, 
    where,
    from,
    to,
    bullets,
    skills = [],
    isLast = false,
    presentLabel = "today"
}:CVStationProps) {
    const formatSkillLabel = (skill: string) => {
        const match = skill.match(/^[a-zA-Z]+\s*:\s*(.+)$/)
        return match ? match[1].trim() : skill
    }

    return (
        <div className={`relative break-inside-avoid ${isLast ? "pb-0" : "pb-10 md:pb-12"}`}>
            {/* Timeline dot */}
            <span className="timeline-dot" />
            
            {/* Timeline line */}
            {!isLast && <span className="timeline-line" />}
            
            <div className="flex flex-col gap-1 pl-6">
                <h3 className="text-heading-4">{title}</h3>
                <p className="text-body text-text-secondary">{where}</p>
                <p className="text-caption">{from} – {to ? to : presentLabel}</p>
                {bullets.length > 0 && (
                    <ul className="mt-2">
                        {bullets.map((point, index) => (
                            <li key={index} className="text-body-sm">
                                {point}
                            </li>
                        ))}
                    </ul>
                )}
                {skills.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                        {skills.map((skill) => (
                            <Badge key={skill} variant="outline">
                                {formatSkillLabel(skill)}
                            </Badge>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )

}
