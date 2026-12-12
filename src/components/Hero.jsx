// The hero: headline, short pitch, two buttons and a mock-up of the app.
//
// Layout: Grid. On mobile it's one column (text, then the mock-up).
// From lg (1024px) up it becomes two columns side by side.
import Icon from "./Icon.jsx";

// Example data for the mock-up. The three accounts add up to the total:
// 1,904.40 + 2,240.00 + 74.10 (the $80 converted) = 4,218.50
const accounts = [
  { name: "Everyday bank", type: "Bank", amount: "€1,904.40" },
  { name: "Savings", type: "Savings", amount: "€2,240.00" },
  { name: "Wallet", type: "Cash · USD", amount: "$80.00", converted: "≈ €74.10" },
];

const points = [
  "No expense tracking",
  "Euros and dollars, real rates",
  "IOUs with friends",
];

function AppMockup() {
  return (
    <div
      className="mx-auto w-full max-w-sm rounded-3xl border border-ink-100 bg-white p-5 shadow-lift dark:border-ink-800 dark:bg-ink-900 dark:shadow-none"
      aria-label="Preview of the Clear Count app"
      role="img"
    >
      {/* Top: total + currency switch */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-ink-500 dark:text-ink-400">Total balance</p>
          <p className="mt-1 font-display text-4xl font-bold tracking-tight tabular-nums">
            €4,218.50
          </p>
          <p className="mt-1 text-sm font-medium text-gain-700 tabular-nums dark:text-gain-400">
            +€86.20 since last week
          </p>
        </div>
        <div className="flex rounded-full bg-ink-100 p-1 text-xs font-semibold dark:bg-ink-800">
          <span className="rounded-full bg-white px-2.5 py-1 shadow-soft dark:bg-ink-700 dark:shadow-none">
            €
          </span>
          <span className="px-2.5 py-1 text-ink-500 dark:text-ink-400">$</span>
        </div>
      </div>

      {/* History chart */}
      <svg viewBox="0 0 200 60" className="mt-4 h-20 w-full" aria-hidden="true">
        <path
          d="M0 48 L25 44 L50 46 L75 36 L100 38 L125 28 L150 30 L175 18 L200 12 L200 60 L0 60 Z"
          className="fill-brand-50 dark:fill-brand-950"
        />
        <path
          d="M0 48 L25 44 L50 46 L75 36 L100 38 L125 28 L150 30 L175 18 L200 12"
          className="fill-none stroke-brand-600 dark:stroke-brand-400"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Accounts */}
      <ul className="mt-4 divide-y divide-ink-100 dark:divide-ink-800">
        {accounts.map((account) => (
          <li key={account.name} className="flex items-center justify-between gap-3 py-3">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-tile bg-mist-100 font-display text-sm font-bold text-mist-600 dark:bg-mist-900 dark:text-mist-400">
                {account.name[0]}
              </span>
              <div>
                <p className="text-sm font-semibold">{account.name}</p>
                <p className="text-xs text-ink-500 dark:text-ink-400">{account.type}</p>
              </div>
            </div>
            <div className="text-right tabular-nums">
              <p className="text-sm font-semibold">{account.amount}</p>
              {account.converted && (
                <p className="text-xs text-ink-500 dark:text-ink-400">{account.converted}</p>
              )}
            </div>
          </li>
        ))}
      </ul>

      {/* IOUs */}
      <div className="mt-2 grid grid-cols-2 gap-2 text-sm tabular-nums">
        <div className="rounded-tile bg-gain-50 p-3 dark:bg-gain-900">
          <p className="text-xs text-gain-700 dark:text-gain-100">Owed to you</p>
          <p className="font-semibold text-gain-700 dark:text-gain-100">+€120.00</p>
        </div>
        <div className="rounded-tile bg-loss-50 p-3 dark:bg-loss-900">
          <p className="text-xs text-loss-700 dark:text-loss-100">You owe</p>
          <p className="font-semibold text-loss-700 dark:text-loss-100">−€45.00</p>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="bg-linear-to-b from-brand-50 to-white dark:from-brand-950 dark:to-ink-950"
    >
      <div className="mx-auto grid max-w-page items-center gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-2 lg:gap-16 xl:py-28">
        {/* Text */}
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3 py-1 text-sm font-medium text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-200">
            <span className="size-2 rounded-full bg-gain-600 dark:bg-gain-400" aria-hidden="true" />
            No expense tracking needed
          </p>

          <h1 className="mt-6 text-5xl font-extrabold text-ink-950 md:text-6xl xl:text-hero dark:text-white">
            Know what you <span className="text-brand-600 dark:text-brand-400">actually</span>{" "}
            have.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg text-ink-600 lg:mx-0 dark:text-ink-300">
            Your banks, your savings, the cash in your wallet, euros and dollars, and the money
            friends owe you. All in one total. Just update your balances whenever you check.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#get-started"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 font-semibold text-white shadow-soft transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:bg-brand-500 dark:shadow-none dark:hover:bg-brand-400 dark:focus-visible:outline-brand-400"
            >
              Get started, it's free
              <Icon name="arrowRight" className="size-4" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-ink-200 bg-white px-6 py-3.5 font-semibold text-ink-800 transition-colors hover:border-ink-300 hover:bg-ink-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 dark:hover:bg-ink-800 dark:focus-visible:outline-brand-400"
            >
              See how it works
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink-600 lg:justify-start dark:text-ink-300">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-1.5">
                <Icon name="check" className="size-4 text-gain-600 dark:text-gain-400" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* App mock-up */}
        <AppMockup />
      </div>
    </section>
  );
}

export default Hero;
