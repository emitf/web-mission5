# Clear Count · Landing page
## Mission M5 · Web Development I

This is the landing page for Clear Count, the money app I made in Mission 4. Clear Count is for knowing how much you actually have: your banks, your savings and your cash, in any currency, plus what you owe friends and what they owe you, all in one total. You don't log every expense, you just update your balances whenever you check.

The page explains what the app does and who it's for, and tries to get you to start using it.

## What's on the page

- A header with the menu, a dark mode button and a "Get Clear Count" button. On phones the menu opens from a button.
- A hero with the headline, the main buttons and a mock-up of the app.
- How it works, in three steps.
- The features
- A "Who it's for" section.
- A FAQ.
- A final call to action and the footer.

## How to run it

You need Node.js 22.12 or newer.

        npm install
        npm run dev

Then open http://localhost:5173.

## Seeing the bonus

The entrance animation is a @keyframes called fade-up inside @theme, so Tailwind turns it into the classes animate-fade-up and animate-fade-up-late. You can see it when the page loads: the hero text comes up first and the app mock-up comes in just after. If your system is set to reduce motion, it doesn't play.

## Use of AI

I used Claude (in Claude Code) as a programming partner. The idea was mine, to make the landing page for my Mission 4 app, and I built it with Claude in stages, deciding what to add or change at each one. After each stage I reviewed the code, asked about the parts I didn't understand, and checked with npm run dev that everything worked before committing to GitHub.

## Autopsy

1. At first the page had a section comparing Clear Count with budgeting apps, with crosses next to what they do. But that made those apps look bad, and Clear Count isn't meant to replace them, it's a different app for a different purpose. So I changed it to a "Who it's for" section that says who Clear Count is for, and that a budgeting app is the right tool if you want to see where every euro goes. A comparison is more common on landing pages, but it said the wrong thing about my app.

2. The first version of the design was clean but looked too basic, so I added a glow and glass style with soft coloured backgrounds.
