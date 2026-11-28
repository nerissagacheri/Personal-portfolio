import type { ReactNode } from "react";

type Props = {
  label: string;
  /** One or two short words, set as large as the screen allows. */
  word: string;
  /** Width of the word in ems at this weight, so it can be sized to the column. */
  em: number;
  title: ReactNode;
  theme: "violet" | "blossom" | "lime" | "ink" | "murram";
  children?: ReactNode;
};

export default function PageHead({ label, word, em, title, theme, children }: Props) {
  return (
    <header className={`page-head t-${theme}`} data-src="components/PageHead.tsx">
      <div className="wrap">
        <p className="label">{label}</p>
        <h1>
          <span className="page-word" style={{ "--em": em } as React.CSSProperties}>
            {[...word].map((c, i) => (
              <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 45}ms` }}>
                {c === " " ? " " : c}
              </span>
            ))}
          </span>
          <span className="sr-only">{word}. </span>
          <span className="page-title">{title}</span>
        </h1>
        {children && <p className="lede">{children}</p>}
      </div>
    </header>
  );
}
