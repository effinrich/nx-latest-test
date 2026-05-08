import type { Metadata } from "next"
import { ThemeProvider } from "../components/theme-provider"
import { Sidebar } from "../components/sidebar"
import "@tidy/ui/styles"

export const metadata: Metadata = {
  title: "Tidy Finance | Dashboard",
  description: "Your personal finance dashboard",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 overflow-auto">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
