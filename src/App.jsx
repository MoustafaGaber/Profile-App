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

const ICON_PATHS = {
  mail: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
  linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  github: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
}

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="h-5 w-5 fill-current">
      <path d={ICON_PATHS[name]} />
    </svg>
  )
}

const contacts = [
  { name: 'mail', href: 'mailto:safi_hp@yahoo.com', label: 'Email safi_hp@yahoo.com' },
  { name: 'linkedin', href: 'https://www.linkedin.com/in/moustafagaber', label: 'LinkedIn profile', external: true },
  { name: 'github', href: GITHUB, label: 'GitHub profile', external: true },
  { name: 'youtube', href: YOUTUBE, label: 'YouTube channel', external: true },
]

const wrap = 'mx-auto max-w-[960px] px-5 sm:px-6'
const section = 'border-t border-line py-14 sm:py-[72px]'
const iconLink = 'inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-mute no-underline transition-colors hover:border-accent hover:bg-paper hover:text-accent'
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
        <a href={p.url} target="_blank" rel="noopener noreferrer">View on GitHub</a>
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
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="rounded-md border border-accent bg-accent px-[22px] py-3 font-semibold !text-white no-underline hover:opacity-90">GitHub</a>
                <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="rounded-md border border-accent px-[22px] py-3 font-semibold text-accent no-underline hover:opacity-90">YouTube</a>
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
          <p className="mt-7"><a href={`${GITHUB}?tab=repositories`} target="_blank" rel="noopener noreferrer">See all repositories on GitHub</a></p>
        </Section>
      </main>

      <footer id="contact" className="border-t border-line pb-16 pt-14">
        <div className={wrap}>
          <h2 className={h2}>Contact</h2>
          <ul className="flex flex-wrap items-center gap-3">
            {contacts.map((c) => (
              <li key={c.name}>
                <a
                  href={c.href}
                  aria-label={c.label}
                  title={c.label}
                  className={iconLink}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <Icon name={c.name} />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-mute">&copy; Moustafa Gaber</p>
        </div>
      </footer>
    </>
  )
}
