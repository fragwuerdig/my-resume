import { CVStation, CVStationProps } from "./CVStation"

export interface CVSectionProps {
    title: string,
    stations: CVStationProps[]
    presentLabel?: string
}

export function CVSection({title, stations, presentLabel}:CVSectionProps) {

    return(
        <div className="px-4 md:px-8 lg:px-12 pt-8 md:pt-12 pb-4 last:pb-8">
            <h2 className="section-title print-avoid-break-after">
                {title}
            </h2>
            <div className="relative pl-6 print-avoid-break-before">
                {stations.map((prop, index) => (
                    <div key={index} className={index === 0 ? "print-keep-together" : ""}>
                        <CVStation
                            title={prop.title}
                            where={prop.where}
                            from={prop.from}
                            to={prop.to}
                            bullets={prop.bullets}
                            skills={prop.skills}
                            isLast={index === stations.length - 1}
                            presentLabel={presentLabel}
                        />
                    </div>
                ))}
            </div>
        </div>
    )

}
