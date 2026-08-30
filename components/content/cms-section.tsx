import type { ReactNode } from "react";
import type { QueryResult } from "@/types/cms";

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-white/15 px-6 py-12 text-center">
      <p className="text-lg font-medium tracking-tight">{title}</p>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

export function CmsSection<T>({
  result,
  emptyTitle,
  emptyDescription,
  hideWhenEmpty = false,
  children,
}: {
  result: QueryResult<T>;
  emptyTitle: string;
  emptyDescription: string;
  hideWhenEmpty?: boolean;
  children: (data: T) => ReactNode;
}) {
  if (result.status === "empty") {
    if (hideWhenEmpty) return null;
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }
  return <>{children(result.data)}</>;
}
