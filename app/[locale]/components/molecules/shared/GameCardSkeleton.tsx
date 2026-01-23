import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@shadcn/ui/card';
import { Skeleton } from '@shadcn/ui/skeleton';

export default function GameCardSkeleton() {
  return (
    <Card className="border-primary/20 relative overflow-hidden p-0">
      {/* Image Skeleton */}
      <Skeleton className="aspect-[1/1] w-full rounded-none" />

      <CardHeader className="px-4">
        <div className="flex items-start justify-between gap-2">
          {/* Title Skeleton */}
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-3/4" />
          </div>
          {/* Price Skeleton */}
          <Skeleton className="h-6 w-16" />
        </div>
      </CardHeader>

      <CardContent className="px-4">
        <div className="flex items-center justify-center gap-6">
          {/* Rating Skeleton */}
          <Skeleton className="h-4 w-12" />
          {/* Reviews Skeleton */}
          <Skeleton className="h-4 w-8" />
          {/* Players Skeleton */}
          <Skeleton className="h-4 w-12" />
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 px-4 pt-10 pb-4">
        {/* Quick View Button Skeleton */}
        <Skeleton className="h-9 flex-1 rounded-lg" />
        {/* Cart Button Skeleton */}
        <Skeleton className="h-9 w-9 rounded-lg" />
      </CardFooter>
    </Card>
  );
}
