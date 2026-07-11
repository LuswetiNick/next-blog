"use client"
import usePresence from "@convex-dev/presence/react"
import FacePile from "@convex-dev/presence/facepile"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"

interface iAppProps {
  roomId: Id<"posts">
  userId: string
}

const PostPresence = ({ roomId, userId }: iAppProps) => {
  const presenceState = usePresence(api.presence, roomId, userId)
  if (!presenceState || presenceState.length === 0) return null

  return (
    <div className="flex items-center gap-2">
      <p className="text-sm text-muted-foreground uppercase">Viewing now</p>
      <div>
        <FacePile presenceState={presenceState} />
      </div>
    </div>
  )
}

export default PostPresence
