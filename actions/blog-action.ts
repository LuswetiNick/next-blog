"use server"

import { api } from "@/convex/_generated/api"
import { fetchAuthMutation } from "@/lib/auth-server"
import { BlogPost, blogPostSchema } from "@/schemas/blog"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createBlogPostAction(values: BlogPost) {
  try {
    const parsedValues = blogPostSchema.safeParse(values)

    if (!parsedValues.success) {
      throw new Error("Invalid blog post data")
    }
    const imagePostUrl = await fetchAuthMutation(
      api.posts.generateImageUploadUrl,
      {}
    )
    const uploadUrl = await fetch(imagePostUrl, {
      method: "POST",
      headers: {
        "Content-Type": parsedValues.data.image.type,
      },
      body: parsedValues.data.image,
    })
    if (!uploadUrl.ok) {
      return {
        error: "Failed to upload image",
      }
    }
    const { storageId } = await uploadUrl.json()
    await fetchAuthMutation(api.posts.createBlogPost, {
      title: parsedValues.data.title,
      content: parsedValues.data.content,
      imageStorageId: storageId,
    })
  } catch {
    return {
      error: "Failed to upload blog post",
    }
  }

  revalidatePath("/blog")
  return redirect("/")
}
