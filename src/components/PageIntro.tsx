import { Tideline } from "./Tideline";

/** Title band for inner pages. Ends on the tide line into the page body. */
export function PageIntro({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-12 sm:px-8 sm:pt-20">
        <h1 className="max-w-3xl text-5xl sm:text-6xl">{title}</h1>
        {children && (
          <div className="mt-6 max-w-2xl text-lg text-tide">{children}</div>
        )}
      </div>
      <Tideline />
    </section>
  );
}
