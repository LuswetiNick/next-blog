import CommentSection from "@/components/comment-section"
import BlogNotFound from "@/components/empty-states/blog-not-found"
import PostPresence from "@/components/post-presence"
import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
import { fetchAuthQuery } from "@/lib/auth-server"
import { postDateFormatter } from "@/lib/utils"
import { fetchQuery, preloadQuery } from "convex/nextjs"
import { ArrowLeftIcon } from "lucide-react"
import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

interface BlogPostPageProps {
  params: Promise<{ postId: Id<"posts"> }>
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { postId } = await params

  const blogPost = await fetchQuery(api.posts.getBlogPostById, {
    postId: postId,
  })
  if (!blogPost) {
    return {
      title: "Blog Post Not Found",
      description: "The blog post you are looking for was not found",
    }
  }
  return {
    title: blogPost.title,
    description: blogPost.content,
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { postId } = await params

  const [blogPost, preloadedComments, userId] = await Promise.all([
    await fetchQuery(api.posts.getBlogPostById, {
      postId: postId,
    }),
    await preloadQuery(api.comments.getCommentsByPostId, {
      postId: postId,
    }),
    await fetchAuthQuery(api.presence.getUserId),
  ])

  if (!blogPost) {
    return <BlogNotFound />
  }
  return (
    <div className="relative animate-in space-y-4 duration-300 fade-in">
      <Link href="/blog" className={buttonVariants({ variant: "outline" })}>
        <ArrowLeftIcon /> Back to blog
      </Link>

      <div className="relative h-100 w-full overflow-hidden rounded-md shadow-sm">
        <Image
          src={
            blogPost.imageUrl ??
            "https://images.unsplash.com/photo-1779896412291-dd291eaefd4b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dk"
          }
          alt={blogPost.title}
          className="object-cover transition-transform duration-300 hover:scale-105"
          fill
        />
      </div>
      <div>
        <h1 className="mt-4 text-3xl font-bold">{blogPost.title}</h1>
        <p className="mt-2 text-muted-foreground">
          Published on{" "}
          {postDateFormatter.format(new Date(blogPost._creationTime))}
        </p>
        <div className="text-background">
          <PostPresence roomId={blogPost._id} userId={userId} />
        </div>
      </div>
      <Separator className="my-8" />
      <div className="mt-6">
        <p className="text-lg text-foreground/90">{blogPost.content}</p>
      </div>
      <Separator className="my-8" />
      <CommentSection preloadedComments={preloadedComments} />
    </div>
  )
}
