import { Id } from "@/convex/_generated/dataModel"
import z from "zod"

export const commentSchema = z.object({
  comment: z.string().min(3, "Comment is required"),
  postId: z.custom<Id<"posts">>(),
})

export type Comment = z.infer<typeof commentSchema>
