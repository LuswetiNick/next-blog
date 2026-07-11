import LoadBlogPostsSkeleton from "@/components/loading/loading-blog-posts"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { api } from "@/convex/_generated/api"
import { postDateFormatter } from "@/lib/utils"
import { fetchQuery } from "convex/nextjs"
import { ArrowRightIcon, CalendarDaysIcon } from "lucide-react"
import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Blog Pro | Blogs",
  description: "Expand your knowledge with these hand-picked posts.",
}

export default function BlogPage() {
  return (
    <section className="w-full min-w-0">
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold md:text-3xl lg:text-4xl">
          Blogs
        </h2>

        <p className="text-lg text-muted-foreground md:text-xl">
          Expand your knowledge with these hand-picked posts.
        </p>
      </div>
      <Suspense fallback={<LoadBlogPostsSkeleton />}>
        <LoadingBlogPosts />
      </Suspense>
    </section>
  )
}

async function LoadingBlogPosts() {
  const blogPosts = await fetchQuery(api.posts.getAllBlogPosts)
  return (
    <div className="mt-6 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {blogPosts?.map((post) => (
        <Card
          key={post.title}
          className="group h-full transition-all duration-300"
        >
          <CardHeader>
            <div className="relative h-59.5 overflow-hidden rounded-lg">
              <Image
                src={
                  post.imageUrl ??
                  "https://images.unsplash.com/photo-1779896412291-dd291eaefd4b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dk"
                }
                alt={post.title}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                fill
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-3.5">
            <div className="flex items-center justify-between gap-1.5"></div>
            <h3 className="line-clamp-2 text-lg font-medium md:text-xl">
              <Link href={`/blog/${post._id}`}>{post.title}</Link>
            </h3>
            <p className="line-clamp-3 truncate text-base text-muted-foreground">
              {post.content}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <CalendarDaysIcon className="size-4" />
                <span className="text-base">
                  {postDateFormatter.format(new Date(post._creationTime))}
                </span>
              </div>
              <Button
                variant="outline"
                className="group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground dark:group-hover:bg-primary dark:hover:bg-primary"
                render={
                  <Link href={`/blog/${post._id}`}>
                    {" "}
                    <ArrowRightIcon className="size-4 -rotate-45" />
                    <span>Read more</span>
                  </Link>
                }
                nativeButton={false}
              ></Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
