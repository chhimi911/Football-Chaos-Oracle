const details = [
  ["AI-assisted build", "Design and coding had AI assistance."],
  ["Browser-only runtime", "Predictions use local templates and code."],
  ["No API key", "There are no model calls or required credentials."],
  ["Private by default", "Your inputs are not sent anywhere."],
];

export function HowBuilt() {
  return (
    <section
      aria-labelledby="how-built-title"
      className="border-y-2 border-black bg-[#3157d5] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div>
            <h2
              id="how-built-title"
              className="display-type text-5xl leading-[0.9] sm:text-6xl"
            >
              How this
              <br />
              was built
            </h2>
            <p className="mt-5 max-w-md text-base font-bold leading-relaxed text-blue-100">
              The build process used AI-assisted design and coding. The product
              itself is deliberately simple: everything runs locally in your
              browser.
            </p>
          </div>
          <dl className="grid gap-px border-2 border-white bg-white sm:grid-cols-2">
            {details.map(([title, description]) => (
              <div key={title} className="bg-[#3157d5] p-6">
                <dt className="text-sm font-black uppercase tracking-[0.1em] text-[#c9ff35]">
                  {title}
                </dt>
                <dd className="mt-3 max-w-sm text-base font-bold leading-relaxed text-blue-50">
                  {description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
