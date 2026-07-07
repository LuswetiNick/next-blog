import { buttonVariants } from "@/components/ui/button"
import { FieldDescription } from "@/components/ui/field"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="absolute top-5 left-5">
        <Link
          href="/"
          className={buttonVariants({ size: "sm", variant: "outline" })}
        >
          <ArrowLeft />
          Back to Home
        </Link>
      </div>
      <div className="flex w-full max-w-md flex-col gap-6">
        {children}
        <FieldDescription className="px-6 text-center">
          By clicking continue, you agree to our{" "}
          <Link href="#">Terms of Service</Link> and{" "}
          <Link href="#">Privacy Policy</Link>.
        </FieldDescription>
      </div>
    </div>
  )
}
