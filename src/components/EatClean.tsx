const features = [
  { title: 'Set your goals', text: 'Enter your activity, nutrition preferences, excluded ingredients, and weekly grocery budget.' },
  { title: 'Build your week', text: 'Review a week of meals, swap individual meals, and see how those choices affect nutrition totals and the budget.' },
  { title: 'Shop by package', text: 'Pick a grocery store and switch between what to buy and an estimated cost breakdown based on full packages and sample prices.' },
]

export function EatClean() {
  return (
    <div>
      <p className="max-w-3xl text-xl leading-relaxed text-ink">
        I built EatClean with HTML, CSS, and JavaScript to help people turn fitness goals into a meal plan they can afford and shop for.
      </p>
      <a
        href={`${import.meta.env.BASE_URL}demos/eatclean.html`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-block rounded-lg bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-sea-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
      >
        Try the EatClean demo <span aria-hidden="true">↗</span>
      </a>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {features.map(({ title, text }) => (
          <div key={title} className="portfolio-card p-6">
            <h2 className="text-xl font-bold text-navy">{title}</h2>
            <p className="mt-3 leading-relaxed text-ink">{text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
