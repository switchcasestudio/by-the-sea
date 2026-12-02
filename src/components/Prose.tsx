/** Long-form text for policy pages. */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-6 sm:px-8 [&_h2]:mt-12 [&_h2]:text-3xl [&_h2:first-child]:mt-0 [&_p]:mt-4 [&_p]:text-harbor/85 [&_a]:underline [&_a]:underline-offset-4">
      {children}
    </div>
  );
}
