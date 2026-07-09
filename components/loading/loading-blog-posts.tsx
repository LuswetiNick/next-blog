import { Skeleton } from "../ui/skeleton"
import { Card, CardContent, CardHeader } from "../ui/card"

const LoadBlogPostsSkeleton = () => {
  return (
    <div className="mt-6 grid w-full min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(3)].map((_, index) => (
        <Card key={index} className="h-full w-full min-w-0">
          <CardHeader>
            <Skeleton className="h-59.5 w-full rounded-lg" />
          </CardHeader>
          <CardContent className="space-y-3.5">
            <div className="flex items-center justify-between gap-1.5"></div>
            <div className="space-y-2">
              <Skeleton className="h-6 w-4/5" />
              <Skeleton className="h-6 w-3/5" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                <Skeleton className="size-4 rounded-sm" />
                <Skeleton className="h-5 w-24" />
              </div>
              <Skeleton className="h-9 w-28 rounded-md" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default LoadBlogPostsSkeleton
