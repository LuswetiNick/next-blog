"use client"
import { navLinks } from "@/constants"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { Button } from "./ui/button"
import MobileNav from "./mobile-nav"
import { useConvexAuth } from "convex/react"
import { Loader } from "lucide-react"
import { authClient } from "@/lib/auth-client"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

const Navbar = () => {
  const { isAuthenticated, isLoading } = useConvexAuth()
  const router = useRouter()
  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/50"
      )}
    >
      <nav className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="text-2xl font-bold">
          Blog<span className="text-primary">Pro.</span>
        </Link>
        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Button
              key={link.href}
              variant="ghost"
              render={<Link href={link.href}>{link.label}</Link>}
              nativeButton={false}
            />
          ))}
          {isLoading ? (
            <div>
              <Loader className="animate-spin" />
            </div>
          ) : isAuthenticated ? (
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                authClient.signOut({
                  fetchOptions: {
                    onSuccess: () => {
                      toast.success("Logged out successfully")
                      router.push("/")
                    },
                    onError: (error) => {
                      toast.error(`Error logging out: ${error.error.message}`)
                    },
                  },
                })
              }
            >
              Logout
            </Button>
          ) : (
            <>
              <Button
                size="sm"
                variant="outline"
                render={<Link href="/auth/login">Sign In</Link>}
                nativeButton={false}
              >
                Sign In
              </Button>
              <Button
                size="sm"
                render={<Link href="/auth/signup">Get Started</Link>}
                nativeButton={false}
              >
                Get Started
              </Button>
            </>
          )}
        </div>
        <MobileNav />
      </nav>
    </header>
  )
}

export default Navbar
