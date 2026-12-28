import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils/cn'

type PageIntroProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  titleId?: string
  descriptionId?: string
  action?: ReactNode
}

export function PageIntro({
  eyebrow,
  title,
  description,
  titleId,
  descriptionId,
  action,
  className,
  ...props
}: PageIntroProps) {
  return (
    <header {...props} className={cn('experience-page-intro', className)}>
      <div>
        {eyebrow && <p className="experience-eyebrow">{eyebrow}</p>}
        <h1 id={titleId} data-page-title="">
          {title}
        </h1>
        {description && (
          <p id={descriptionId} className="experience-page-description">
            {description}
          </p>
        )}
      </div>
      {action && <div className="experience-page-action">{action}</div>}
    </header>
  )
}
