import Image from "next/image"
import { SocialLink, GitHubIcon, XIcon, TelegramIcon, LinkedInIcon, EmailIcon } from "./SocialLink"

export interface Social {
  type: "github" | "x" | "telegram" | "linkedin" | "email"
  href: string
  label?: string
}

export interface ProfileCardProps {
  name: string
  title?: string
  imageSrc?: string
  socials?: Social[]
  className?: string
}

const socialIcons = {
  github: <GitHubIcon />,
  x: <XIcon />,
  telegram: <TelegramIcon />,
  linkedin: <LinkedInIcon />,
  email: <EmailIcon />,
}

const socialLabels = {
  github: "GitHub",
  x: "X (Twitter)",
  telegram: "Telegram",
  linkedin: "LinkedIn",
  email: "Email",
}

export function ProfileCard({
  name,
  title,
  imageSrc,
  socials = [],
  className = "",
}: ProfileCardProps) {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      {/* Profile Image */}
      <div className="relative w-40 h-40 md:w-48 md:h-48 mb-6">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={name}
            fill
            className="profile-image"
            priority
          />
        ) : (
          <div className="w-full h-full rounded-full bg-surface-alt flex items-center justify-center border-4 border-surface shadow-card">
            <span className="text-4xl font-bold text-accent">
              {name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
        )}
      </div>

      {/* Name */}
      <h1 className="text-heading-2 mb-1">{name}</h1>
      
      {/* Title */}
      {title && (
        <p className="text-body-sm mb-6">{title}</p>
      )}

      {/* Social Links */}
      {socials.length > 0 && (
        <div className="flex items-center gap-3 print:hidden">
          {socials.map((social) => (
            <SocialLink
              key={social.type}
              href={social.href}
              icon={socialIcons[social.type]}
              label={social.label || socialLabels[social.type]}
            />
          ))}
        </div>
      )}
    </div>
  )
}
