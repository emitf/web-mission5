// The heading every section starts with: a small label, the title and
// an optional line of text. Centred, with a readable max width.
function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold tracking-wide text-brand-700 uppercase dark:text-brand-300">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl text-balance font-extrabold text-ink-950 md:text-4xl xl:text-5xl dark:text-white">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg text-ink-600 dark:text-ink-300">{children}</p>}
    </div>
  );
}

export default SectionHeading;
