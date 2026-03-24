import "./globals.css"
import Sidebar from "@components/sidebar"

type LayoutProps = {
    children: React.ReactNode
}

export default function Layout ({ children }: LayoutProps) {
    return (
        <html lang="en">
            <body>
                <Sidebar />
                {children}
            </body>
        </html>
    )
}
