import type { SidebarProps } from "./types"

export function Sidebar ({ children, className = "", ...props }: SidebarProps) {
    const classes = [
        "flex h-full min-h-screen w-16 min-w-16 flex-col items-center gap-3 border-r border-neutral-800 bg-neutral-950 px-2 py-4 text-neutral-100 shadow-sm shadow-neutral-950/20",
        className
    ].filter(Boolean).join(" ")

    return (
        <aside className={classes} {...props}>
            <nav aria-label="Sidebar" className="flex w-full flex-1 flex-col items-center gap-2">
                {children ?? (
                    <>
                        <button
                            type="button"
                            aria-label="Home"
                            className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-900 text-neutral-100 transition-colors hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-400"
                        >
                            <span className="h-5 w-5 rounded-sm border border-neutral-500 bg-neutral-700" />
                        </button>
                        <button
                            type="button"
                            aria-label="Search"
                            className="flex h-11 w-11 items-center justify-center rounded-xl text-neutral-300 transition-colors hover:bg-neutral-900 hover:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-400"
                        >
                            <span className="h-5 w-5 rounded-full border-2 border-current" />
                        </button>
                        <button
                            type="button"
                            aria-label="Settings"
                            className="mt-auto flex h-11 w-11 items-center justify-center rounded-xl text-neutral-300 transition-colors hover:bg-neutral-900 hover:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-400"
                        >
                            <span className="h-5 w-5 rounded-full border border-current bg-neutral-800" />
                        </button>
                    </>
                )}
            </nav>
        </aside>
    )
}

export default Sidebar
