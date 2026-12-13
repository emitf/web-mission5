// Before / after: a typical budgeting app vs Clear Count.
//
// Layout: Grid with two columns from md (768px) up, so both cards are
// always the same height. On mobile they stack.
import Icon from "./Icon.jsx";
import SectionHeading from "./SectionHeading.jsx";

const otherApps = [
  "Log every single expense",
  "Sort everything into categories",
  "Keep a budget up to date",
  "Give up after two weeks",
];

const clearCount = [
  "Update your balances when you check",
  "About a minute a week",
  "Euros, dollars and IOUs included",
  "Always know your real total",
];

function Comparison() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-page">
        <SectionHeading eyebrow="Why Clear Count" title="Stop logging every coffee">
          Most money apps want to know everything you spend. You only wanted to know how much you
          have.
        </SectionHeading>

        <div className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
          {/* The old way */}
          <div className="rounded-card border border-ink-100 bg-ink-50 p-6 md:p-8 dark:border-ink-800 dark:bg-ink-900">
            <h3 className="text-lg font-bold text-ink-600 dark:text-ink-300">Other money apps</h3>
            <ul className="mt-6 space-y-4">
              {otherApps.map((item) => (
                <li key={item} className="flex items-start gap-3 text-ink-600 dark:text-ink-300">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-loss-100 text-loss-700 dark:bg-loss-900 dark:text-loss-100">
                    <Icon name="close" className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* The Clear Count way: highlighted with the brand colour */}
          <div className="rounded-card border-2 border-brand-600 bg-white p-6 shadow-lift md:p-8 dark:border-brand-400 dark:bg-ink-900 dark:shadow-none">
            <h3 className="flex items-center gap-2 text-lg font-bold text-ink-950 dark:text-white">
              <img src="/favicon.svg" alt="" className="size-6" />
              Clear Count
            </h3>
            <ul className="mt-6 space-y-4">
              {clearCount.map((item) => (
                <li key={item} className="flex items-start gap-3 font-medium text-ink-900 dark:text-ink-100">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gain-100 text-gain-700 dark:bg-gain-900 dark:text-gain-100">
                    <Icon name="check" className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Comparison;
