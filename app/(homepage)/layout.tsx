import Navbar from "@/components/navbar"

export default function HomepageLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex min-h-svh w-full max-w-7xl p-6 lg:px-8">
        {children}
      </main>
    </>
  )
}
