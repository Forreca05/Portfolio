import { education } from "../constants"

const Education = () => {
  const { degrees, extras } = education
  return (
    <section className="c-space mt-20 md:mt-30">
      <h2 className="text-heading">My Education</h2>

      <ul className="mt-12 border-t border-white/15">
        {degrees.map(({ degree, school, date, note }) => (
          <li
            key={degree}
            className="grid gap-1 border-b border-white/15 py-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12 md:py-8"
          >
            <p className="text-neutral-400 md:pt-1 md:text-lg">{date}</p>
            <div>
              <h3 className="text-xl font-bold md:text-2xl">{degree}</h3>
              <p className="mt-1 text-neutral-400">{school}</p>
              {note && <p className="mt-1 text-neutral-400">{note}</p>}
            </div>
          </li>
        ))}
      </ul>

      <dl className="mt-8 space-y-6 md:space-y-4">
        {extras.map(({ label, items }) => (
          <div key={label} className="grid gap-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12">
            <dt className="text-neutral-400 md:text-lg">{label}</dt>
            {/* One cell for all items, whatever their number */}
            <div className="space-y-1 text-neutral-200">
              {items.map((item) => (
                <dd key={item}>{item}</dd>
              ))}
            </div>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Education
