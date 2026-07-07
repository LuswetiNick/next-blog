"use client"
import { Menu } from "lucide-react"
import { Button } from "./ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet"
import { navLinks } from "@/constants"
import Link from "next/link"

const MobileNav = () => {
  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger
          render={
            <Button variant="outline">
              <Menu />
            </Button>
          }
        />
        <SheetContent>
          <SheetHeader>
            <SheetTitle>
              Blog<span className="text-primary">Pro.</span>
            </SheetTitle>
          </SheetHeader>
          <div className="grid flex-1 auto-rows-min gap-6 px-4">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                variant="ghost"
                render={<Link href={link.href}>{link.label}</Link>}
                nativeButton={false}
              />
            ))}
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
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export default MobileNav
