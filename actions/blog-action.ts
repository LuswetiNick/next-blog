"use server"

import { api } from "@/convex/_generated/api"
import { fetchAuthMutation } from "@/lib/auth-server"
import { BlogPost, blogPostSchema } from "@/schemas/blog"
import { redirect } from "next/navigation"

export async function createBlogPostAction(values: BlogPost) {
  const parsedValues = blogPostSchema.safeParse(values)

  if (!parsedValues.success) {
    throw new Error("Invalid blog post data")
  }

  await fetchAuthMutation(api.posts.createBlogPost, {
    title: parsedValues.data.title,
    content: parsedValues.data.content,
  })
  return redirect("/")
}
