"use client"

import { useState } from "react"

import { CVStation, CVStationProps } from "./CVStation"

export interface CVSectionProps {
    title: string,
    stations: CVStationProps[]
    presentLabel?: string
    printBreakBefore?: boolean
}

interface RenderStation extends CVStationProps {
    key: string
    stationIndices: number[]
}

export function CVSection({title, stations, presentLabel, printBreakBefore = false}:CVSectionProps) {
    const [expandedStates, setExpandedStates] = useState<boolean[]>(() => stations.map(() => true))

    const toggleStations = (indices: number[]) => {
        setExpandedStates((current) => {
            const next = [...current]
            const shouldExpand = indices.some((index) => !current[index])

            for (const index of indices) {
                next[index] = shouldExpand
            }

            return next
        })
    }

    const parseMonthYear = (value?: string) => {
        if (!value) {
            return Number.POSITIVE_INFINITY
        }

        const match = value.match(/^(\d{2})\/(\d{4})$/)
        if (!match) {
            return Number.NEGATIVE_INFINITY
        }

        const [, month, year] = match
        return Number(year) * 100 + Number(month)
    }

    const titleGroups = new Map<string, number[]>()

    stations.forEach((station, index) => {
        const group = titleGroups.get(station.title) ?? []
        group.push(index)
        titleGroups.set(station.title, group)
    })

    const renderStations: RenderStation[] = []

    stations.forEach((station, index) => {
        const groupIndices = titleGroups.get(station.title) ?? [index]
        const collapsedGroupIndices = groupIndices.filter((groupIndex) => !expandedStates[groupIndex])

        if (expandedStates[index]) {
            renderStations.push({
                ...station,
                key: `${station.title}-${index}`,
                stationIndices: [index],
                presentLabel
            })
            return
        }

        if (collapsedGroupIndices[0] !== index) {
            return
        }

        const groupedStations = collapsedGroupIndices.map((groupIndex) => stations[groupIndex])
        const earliestStation = groupedStations.reduce((earliest, current) =>
            parseMonthYear(current.from) < parseMonthYear(earliest.from) ? current : earliest
        )
        const latestStation = groupedStations.reduce((latest, current) =>
            parseMonthYear(current.to) > parseMonthYear(latest.to) ? current : latest
        )

        renderStations.push({
            title: station.title,
            where: collapsedGroupIndices.length > 1 ? undefined : station.where,
            from: earliestStation.from,
            to: latestStation.to,
            bullets: [],
            skills: [],
            presentLabel,
            key: `${station.title}-collapsed-${index}`,
            stationIndices: collapsedGroupIndices
        })
    })

    return(
        <div className={`px-4 md:px-8 lg:px-12 pt-8 md:pt-12 pb-4 last:pb-8 ${printBreakBefore ? "print-section-start" : ""}`}>
            <h2 className="section-title print-avoid-break-after">
                {title}
            </h2>
            <div className="relative pl-6 print-avoid-break-before">
                {renderStations.map((prop, index) => (
                    <div key={prop.key} className={index === 0 ? "print-keep-together" : ""}>
                        <CVStation
                            title={prop.title}
                            where={prop.where}
                            from={prop.from}
                            to={prop.to}
                            bullets={prop.bullets}
                            skills={prop.skills}
                            isLast={index === renderStations.length - 1}
                            presentLabel={presentLabel}
                            isExpanded={prop.stationIndices.every((stationIndex) => expandedStates[stationIndex])}
                            onToggle={() => toggleStations(prop.stationIndices)}
                        />
                    </div>
                ))}
            </div>
        </div>
    )

}
