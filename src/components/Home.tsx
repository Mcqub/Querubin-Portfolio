import { profile, resume } from '../data'

export default function Home() {
  return (
    <section id="home" className="section grid items-center gap-8 wide:grid-cols-[1.3fr_.9fr] wide:gap-14">
      <div>
        <p className="tag">LV. 01 · START</p>
        <h1 className="my-3.5 text-[clamp(34px,5vw,58px)] leading-[1.1] font-extrabold tracking-tight">
          Hi, I'm <em className="text-accent not-italic">{profile.name}</em>
        </h1>
        <p className="text-[19px] font-semibold">{profile.role}</p>
        <p className="mt-3.5 max-w-[52ch] text-muted">{profile.intro}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="btn btn-primary" href="#projects">View my quests</a>
          <a className="btn" href="#contact">Get in touch</a>
          {resume ? (
            <a className="btn" href={resume} download>Download Resume</a>
          ) : (
            import.meta.env.DEV && (
              <button type="button" className="btn border-dashed" title="Sample: add your resume in src/data.ts">Download Resume (sample)</button>
            )
          )}
        </div>
      </div>
      <figure className="w-full max-w-[380px] justify-self-center rounded-[14px] border border-line bg-surface p-2.5 shadow-[14px_14px_0_rgb(242_196_90/.14)]">
        <img src="images/formal-pic.jpg" alt={`Formal portrait of ${profile.shortName}`} className="aspect-4/5 w-full rounded-lg object-cover" />
      </figure>
    </section>
  )
}
