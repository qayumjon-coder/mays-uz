import type { ReactNode } from 'react'

export type SparklePlacement =
  | 'top-left-filled'
  | 'bottom-right-outline'
  | 'top-right-filled'
  | 'bottom-left-outline'

interface SparkleSectionProps {
  placement?: SparklePlacement
  children: ReactNode
}

export function SparkleSection({ children }: SparkleSectionProps) {
  return <div className="relative z-0 overflow-x-clip">{children}</div>
}
