// "Is Clear Count for you?": the situations the app is made for.
//
// Layout: one card with a Grid inside. One column on mobile, two
// columns from md (768px), so the four points form a 2 × 2 block.
import Icon from "./Icon.jsx";
import SectionHeading from "./SectionHeading.jsx";

const reasons = [
  {
    title: "You have money in more than one place",
    text: "A couple of banks, a savings account, some cash in your wallet.",
  },
  {
    title: "You use more than one currency",
    text: "Accounts in euros, dollars or pounds, all added up in the one you choose.",
  },
  {
    title: "Friends owe you money, or you owe them",
    text: "Dinners, trips and tickets you paid for, kept apart from your accounts.",
  },
  {
    title: "You want to watch your savings grow",
    text: "Every update adds a point to your history, so you can see the trend.",
  },
];

function ForYou() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-page">
        <SectionHeading eyebrow="Who it's for" title="Is Clear Count for you?">
          If any of these sound like you, it probably is.
        </SectionHeading>

        <div className="mx-auto mt-14 max-w-4xl rounded-card border-2 border-brand-600 bg-white p-6 shadow-lift md:p-10 dark:border-brand-400 dark:bg-ink-900 dark:shadow-none">
          <ul className="grid gap-8 md:grid-cols-2 md:gap-10">
            {reasons.map((reason) => (
              <li key={reason.title} className="flex items-start gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gain-100 text-gain-700 dark:bg-gain-900 dark:text-gain-100">
                  <Icon name="check" className="size-4" />
                </span>
                <div>
                  <h3 className="font-sans text-lg font-semibold tracking-normal text-ink-950 dark:text-white">
                    {reason.title}
                  </h3>
                  <p className="mt-1 text-ink-600 dark:text-ink-300">{reason.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-ink-500 dark:text-ink-400">
          Want to see where every euro goes? A budgeting app is the right tool for that. Clear Count
          is for knowing how much you have.
        </p>
      </div>
    </section>
  );
}

export default ForYou;
