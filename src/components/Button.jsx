// Reusable button: one place for the button styles instead of repeating
// the same long list of classes everywhere (the "component" way of
// reusing styles in Tailwind).
//
// With href it renders a link (<a>), without it a real <button>.
//   <Button href="#get-started">Get started</Button>
//   <Button variant="secondary" size="md">See how it works</Button>

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:focus-visible:outline-brand-400";

const variants = {
  primary:
    "bg-brand-600 text-white shadow-soft hover:bg-brand-700 dark:bg-brand-500 dark:shadow-none dark:hover:bg-brand-400",
  secondary:
    "border border-ink-200 bg-white text-ink-800 hover:border-ink-300 hover:bg-ink-50 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 dark:hover:bg-ink-800",
};

const sizes = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5",
};

function Button({ href, variant = "primary", size = "lg", className = "", children, ...props }) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
