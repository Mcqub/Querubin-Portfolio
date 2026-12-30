import { certificates } from '../data'

// While the list is empty, samples show in `npm run dev` only. The published site hides the block.
const sampleCertificates = [
  { title: 'Sample certificate', issuer: 'Organization', date: 'Month Year' },
  { title: 'Sample award', issuer: 'Organization', date: 'Month Year' },
]

export default function Extras() {
  const awards = certificates.length || !import.meta.env.DEV ? certificates : sampleCertificates
  if (awards.length === 0) return null

  return (
    <div className="mt-14">
      <h3 className="tag">ACHIEVEMENTS</h3>
      <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(min(100%,380px),1fr))] gap-4">
        {awards.map((award) => (
          <li key={award.title} className="card p-5">
            {'image' in award && award.image ? (
              <img src={`certificates/${award.image}`} alt={`${award.title} certificate`} className="mb-4 w-full rounded-lg" />
            ) : null}
            <p className="font-bold">{award.title}</p>
            <p className="text-sm text-muted">
              {award.issuer}
              {'date' in award && award.date ? ` · ${award.date}` : ''}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
