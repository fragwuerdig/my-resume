export interface RankedCvSkills {
  language: string[]
  techStack: string[]
  devops: string[]
}

type SidebarCategory = keyof RankedCvSkills

type CvSections = Array<{ stations: Array<{ skills: string[] }> }>

function parseSkill(rawSkill: string): { category: SidebarCategory; skill: string } | null {
  const value = rawSkill.trim()
  if (!value) return null

  const prefixed = value.match(/^([a-zA-Z]+)\s*:\s*(.+)$/)
  if (!prefixed) {
    return { category: "techStack", skill: value }
  }

  const rawCategory = prefixed[1].toLowerCase()
  const parsedSkill = prefixed[2].trim()
  if (!parsedSkill) return null

  if (rawCategory === "language") return { category: "language", skill: parsedSkill }
  if (rawCategory === "devops") return { category: "devops", skill: parsedSkill }
  return { category: "techStack", skill: parsedSkill }
}

function rankCvSkills(sections: CvSections): Array<{ category: SidebarCategory; skill: string }> {
  const counts = new Map<string, { category: SidebarCategory; count: number; firstSeen: number }>()
  let index = 0

  for (const section of sections) {
    for (const station of section.stations) {
      for (const rawSkill of station.skills) {
        const parsed = parseSkill(rawSkill)
        if (!parsed) continue

        const key = `${parsed.category}::${parsed.skill}`
        const current = counts.get(key)

        if (current) {
          current.count += 1
        } else {
          counts.set(key, { category: parsed.category, count: 1, firstSeen: index })
          index += 1
        }
      }
    }
  }

  return [...counts.entries()]
    .sort((a, b) => {
      const left = a[1]
      const right = b[1]
      if (right.count !== left.count) return right.count - left.count
      if (left.firstSeen !== right.firstSeen) return left.firstSeen - right.firstSeen
      return a[0].localeCompare(b[0])
    })
    .map(([key, meta]) => ({
      category: meta.category,
      skill: key.split("::")[1] ?? "",
    }))
    .filter((entry) => entry.skill)
}

export function rankCvSkillsByCategory(sections: CvSections): RankedCvSkills {
  const grouped: RankedCvSkills = { language: [], techStack: [], devops: [] }

  for (const entry of rankCvSkills(sections)) {
    grouped[entry.category].push(entry.skill)
  }

  return grouped
}

export function deriveTopCvSkills(sections: CvSections, limit = 8): string[] {
  return rankCvSkills(sections)
    .slice(0, limit)
    .map((entry) => entry.skill)
}
