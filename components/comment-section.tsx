"use client"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
import { Comment, commentSchema } from "@/schemas/comment"
import { zodResolver } from "@hookform/resolvers/zod"
import { Preloaded, useMutation, usePreloadedQuery } from "convex/react"
import { useParams } from "next/navigation"
import { useTransition } from "react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Field, FieldError } from "./ui/field"
import { Separator } from "./ui/separator"
import { Textarea } from "./ui/textarea"

const CommentSection = (props: {
  preloadedComments: Preloaded<typeof api.comments.getCommentsByPostId>
}) => {
  const params = useParams<{ postId: Id<"posts"> }>()
  const data = usePreloadedQuery(props.preloadedComments)

  const [isPending, startTransition] = useTransition()
  const createComment = useMutation(api.comments.createComment)
  const form = useForm<Comment>({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      postId: params.postId,
      comment: "",
    },
  })
  async function onSubmit(data: Comment) {
    startTransition(async () => {
      try {
        await createComment(data)
        toast.success("Comment created successfully!")
        form.reset()
      } catch {
        toast.error("Error creating comment")
      }
    })
  }
  if (data === undefined) {
    return <p>Loading...</p>
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          ({data?.length}) <h2 className="text-2xl font-bold">Comments</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <form className="grid gap-2" onSubmit={form.handleSubmit(onSubmit)}>
          <Controller
            name="comment"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Textarea
                  {...field}
                  id="comment-form-content"
                  aria-invalid={fieldState.invalid}
                  placeholder="Write your comment..."
                  className="resize-none rounded-md border border-input bg-background p-3 text-sm shadow-sm"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Button className="w-full" disabled={isPending} type="submit">
            {isPending ? "Commenting..." : "Comment"}
          </Button>
        </form>

        {data?.length > 0 && <Separator />}
        <section className="space-y-6">
          {data?.map((comment) => (
            <div key={comment._id} className="flex items-start gap-4">
              <Avatar className="flex h-10 w-10 shrink-0 border">
                <AvatarImage
                  src={`https://avatar.vercel.sh/{comment.authorName}`}
                  alt={comment.authorName}
                />
                <AvatarFallback>
                  {comment.authorName.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="grid gap-1.5">
                <div className="flex items-center gap-2">
                  <div className="font-medium">{comment.authorName}</div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(comment._creationTime).toDateString()}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {comment.comment}
                </div>
              </div>
            </div>
          ))}
        </section>
      </CardContent>
    </Card>
  )
}

export default CommentSection
