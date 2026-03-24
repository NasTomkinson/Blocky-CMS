import type { ComponentPropsWithoutRef, ReactNode } from "react"

export type SidebarProps = ComponentPropsWithoutRef<"aside"> & {
    children?: ReactNode
}
