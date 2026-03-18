export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-[#E4E2DC] rounded-lg ${className}`}
    />
  )
}

export function ResultsSkeleton() {
  return (
    <div className="space-y-6 mt-8">
      {/* Verdict banner skeleton */}
      <Skeleton className="h-28 w-full" />
      {/* City cards skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
      </div>
      {/* Charts skeleton */}
      <Skeleton className="h-48 w-full" />
      <Skeleton className="h-64 w-full" />
      {/* Lifestyle scores skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Skeleton className="h-80" />
        <Skeleton className="h-80" />
      </div>
      {/* Negotiation skeleton */}
      <Skeleton className="h-40 w-full" />
    </div>
  )
}
