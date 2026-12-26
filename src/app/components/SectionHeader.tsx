import type { ReactNode } from "react";

type Props = {
  id?: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Link or button shown on the right of the heading at desktop widths. */
  action?: ReactNode;
};

/** Left-aligned section heading with an optional action on the right. */
export default function SectionHeader({ id, title, intro, action }: Props) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
      <div className="max-w-2xl">
        <h2 id={id} className="h-section">
          {title}
        </h2>
        {intro && (
          <p className="mt-3 text-base leading-relaxed text-brand-cream/75">
            {intro}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
