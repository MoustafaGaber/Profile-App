import useProjects from './useProjects.js'

const GITHUB = 'https://github.com/MoustafaGaber'
const YOUTUBE = 'https://www.youtube.com/channel/UCrPL7PER8yatvG1ZY9S0TzA'

const experience = [
  { when: 'September 2000 \u2013 present', place: 'Egypt, Ministry of Education', text: 'Computer science teacher for secondary students. At my school I run TOFAS assessment preparation and QUREO programming classes.' },
  { when: '2012 \u2013 2025', place: 'Bahrain', text: 'Taught computer science to secondary students.' },
  { when: '2002 \u2013 2006', place: 'Saudi Arabia', text: 'Taught computer science to secondary students.' },
]

const skills = [
  ['Frontend', ['React', 'Tailwind CSS', 'JavaScript']],
  ['Backend', ['Node.js', 'MongoDB', 'Django', 'PHP']],
  ['Languages', ['JavaScript', 'Python', 'PHP', 'C#']],
  ['Teaching', ['Computer science', 'TOFAS preparation', 'QUREO']],
]

const wrap = 'mx-auto max-w-[960px] px-5 sm:px-6'
const section = 'border-t border-line py-14 sm:py-[72px]'
const h2 = 'mb-7 text-[28px] font-bold tracking-tight'

function Section({ id, title, children }) {
  return (
    <section id={id} className={section}>
      <div className={wrap}>
        <h2 className={h2}>{title}</h2>
        {children}
      </div>
    </section>
  )
}

function ProjectCard({ p }) {
  return (
    <article className="flex flex-col rounded-lg border border-line bg-white p-[22px]">
      <h3 className="text-[17px] font-bold">{p.title}</h3>
      <p className="mb-3 mt-0.5 break-words font-mono text-xs text-mute [overflow-wrap:anywhere]">{p.repo}</p>
      <p className="mb-4 flex-1 text-[15.5px] text-mute">{p.summary}</p>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="text-mute"><span className="mr-[7px] inline-block h-[9px] w-[9px] rounded-full bg-accent" />{p.language}</span>
        {p.stars > 0 && <span>{'\u2605'} {p.stars}</span>}
        <a href={p.url}>View on GitHub</a>
      </div>
    </article>
  )
}

export default function App() {
  const { projects } = useProjects()
  return (
    <>
      <header className="border-b border-line py-5">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-2`}>
          <a href="#top" className="font-bold !text-ink no-underline">Moustafa Gaber</a>
          <nav className="flex gap-[10px] text-sm sm:gap-5 sm:text-[15px]">
            {['About', 'Experience', 'Skills', 'Projects', 'Contact'].map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="!text-mute no-underline hover:!text-accent">{n}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <div className="py-16 sm:py-24">
          <div className={`${wrap} flex flex-col items-start gap-8 min-[700px]:flex-row-reverse min-[700px]:items-center min-[700px]:justify-between min-[700px]:gap-14`}>
            <img
              src="moustafa.jpg" width="400" height="400" alt="Portrait of Moustafa Gaber"
              className="h-40 w-40 flex-none rounded-full border-[6px] border-white bg-white object-cover object-top shadow-[0_0_0_1px_#e3e2dc,0_8px_24px_rgba(0,0,0,0.06)] min-[700px]:h-60 min-[700px]:w-60"
            />
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.08em] text-accent">Full stack developer &middot; Egypt</p>
              <h1 className="mb-5 text-[clamp(40px,8vw,72px)] font-bold leading-[1.05] tracking-tight">Moustafa Gaber</h1>
              <p className="mb-8 max-w-[620px] text-[clamp(19px,3vw,24px)] text-mute">I build web apps with Node, React and MongoDB, and I teach secondary students to build their own.</p>
              <div className="flex flex-wrap gap-3">
                <a href={GITHUB} className="rounded-md border border-accent bg-accent px-[22px] py-3 font-semibold !text-white no-underline hover:opacity-90">GitHub</a>
                <a href={YOUTUBE} className="rounded-md border border-accent px-[22px] py-3 font-semibold text-accent no-underline hover:opacity-90">YouTube</a>
              </div>
            </div>
          </div>
        </div>

        <Section id="about" title="About">
          <div className="max-w-[660px] space-y-4">
            <p>I teach computer science to secondary students for the Ministry of Education in Egypt, and I have done it since September 2000. I have also taught in Saudi Arabia and Bahrain.</p>
            <p>I build web applications with Node.js, React and MongoDB, and I also work in Python with Django, PHP and C#. I use the same tools I teach, and some of my projects come straight from my classroom work.</p>
            <p>At my school I run TOFAS assessment preparation and QUREO programming classes.</p>
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="border-l-2 border-line pl-6">
            {experience.map((e) => (
              <li key={e.place} className="relative pb-9 last:pb-0">
                <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-accent" />
                <span className="text-sm font-semibold tracking-wide text-mute">{e.when}</span>
                <h3 className="mb-1.5 mt-0.5 text-xl font-bold">{e.place}</h3>
                <p className="max-w-[620px] text-mute">{e.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid grid-cols-1 gap-7 min-[640px]:grid-cols-2">
            {skills.map(([name, items]) => (
              <div key={name}>
                <h3 className="mb-2.5 text-[15px] font-bold uppercase tracking-[0.06em] text-mute">{name}</h3>
                <ul className="flex flex-wrap gap-2">
                  {items.map((s) => <li key={s} className="rounded-full border border-line bg-white px-3.5 py-1 text-[15px]">{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid grid-cols-1 gap-5 min-[640px]:grid-cols-2">
            {projects.map((p) => <ProjectCard key={p.repo} p={p} />)}
          </div>
          <p className="mt-7"><a href={`${GITHUB}?tab=repositories`}>See all repositories on GitHub</a></p>
        </Section>
      </main>

      <footer id="contact" className="border-t border-line pb-16 pt-14">
        <div className={wrap}>
          <h2 className={h2}>Contact</h2>
          <p className="mb-2.5 max-w-[560px]">The best way to reach me is by email. My code is on GitHub and my videos are on YouTube.</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <li><a href="mailto:safi_hp@yahoo.com">safi_hp@yahoo.com</a></li>
            <li><a href="https://www.linkedin.com/in/moustafagaber">linkedin.com/in/moustafagaber</a></li>
            <li><a href={GITHUB}>github.com/MoustafaGaber</a></li>
            <li><a href={YOUTUBE}>YouTube channel</a></li>
          </ul>
          <p className="mt-8 text-sm text-mute">&copy; Moustafa Gaber</p>
        </div>
      </footer>
    </>
  )
}
