// Final call to action: a big purple band before the footer.
// All the "Get started" / "Get Clear Count" buttons link here.
//
// In dark mode the band becomes a deep purple instead of the bright
// brand colour, so it doesn't glare against the dark page.
import Button from "./Button.jsx";
import Icon from "./Icon.jsx";

function CallToAction() {
  return (
    <section id="get-started" className="scroll-mt-16 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto flex max-w-page flex-col items-center rounded-card bg-linear-to-br from-brand-600 via-brand-700 to-brand-900 px-6 py-14 text-center shadow-glow-lg md:px-12 md:py-20 dark:from-brand-700 dark:via-brand-800 dark:to-brand-950">
        <h2 className="max-w-2xl text-3xl font-extrabold text-balance text-white md:text-5xl">
          Know your number in five minutes
        </h2>
        <p className="mt-4 max-w-xl text-lg text-brand-50">
          Add your accounts, type in what's there today, and see your real total. Free, and no bank
          login needed.
        </p>
        <Button href="#get-started" variant="inverse" className="mt-8">
          Get Clear Count
          <Icon name="arrowRight" className="size-4" />
        </Button>
      </div>
    </section>
  );
}

export default CallToAction;
