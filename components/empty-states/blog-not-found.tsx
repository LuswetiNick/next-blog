import Link from "next/link"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "../ui/empty"
import { buttonVariants } from "../ui/button"
import { ArrowLeftIcon } from "lucide-react"

const BlogNotFound = () => {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      <Empty>
        <EmptyHeader>
          <EmptyTitle className="mask-b-from-20% mask-b-to-80% text-9xl font-extrabold">
            OOPS!
          </EmptyTitle>
          <EmptyDescription className="-mt-8 text-nowrap text-foreground/80">
            The blog post you&apos;re looking for might have been <br />
            moved or doesn&apos;t exist.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div>
            <Link
              href="/blog"
              className={buttonVariants({ variant: "outline" })}
            >
              <ArrowLeftIcon /> Back to blogs
            </Link>
          </div>
        </EmptyContent>
      </Empty>
    </div>
  )
}

export default BlogNotFound
