import { Icon } from "./Icon";

type EmptyStateProps = {
  icon?: string;
  title: string;
  description?: string;
  /** Buttons or links shown under the text. */
  actions?: React.ReactNode;
};

export function EmptyState({ icon = "fact_check", title, description, actions }: EmptyStateProps) {
  return (
    <article className="flex flex-col items-center gap-4 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl text-center shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary-container text-primary">
        <Icon name={icon} className="text-headline-lg" />
      </div>
      <div className="flex max-w-md flex-col gap-1">
        <h3 className="font-title text-title-md text-on-surface">{title}</h3>
        {description && <p className="text-pretty font-body text-body-sm text-on-surface-variant">{description}</p>}
      </div>
      {actions && <footer className="flex items-center gap-3">{actions}</footer>}
    </article>
  );
}
