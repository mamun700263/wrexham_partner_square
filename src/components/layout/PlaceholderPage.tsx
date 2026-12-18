import { EmptyState } from "@/components/ui/EmptyState";

/** Stand-in for screens that are not built yet. Delete as each page is implemented. */
export function PlaceholderPage({ title, description, icon }: { title: string; description?: string; icon?: string }) {
  return (
    <EmptyState
      icon={icon ?? "construction"}
      title={`${title} is not built yet`}
      description={description ?? "This route exists so navigation works. Build the screen from its Stitch design."}
    />
  );
}
