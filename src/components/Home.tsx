import React, { useEffect, useState } from 'react';
import styles from './Home.module.scss';
import ColorScheme from './ColorScheme';
import Note from './Note';
import { profileData } from '../data/resume';
import { countVisitor } from '../utils/portfolioApi';
import {
  notes,
  noteKinds,
  projects,
  alsoBuilt,
  wins,
  quotes,
  Quote,
  STAR_FALLBACK,
  GITHUB_REPOS_FALLBACK,
  LAUNCH_VIDEO_EMBED,
  LAUNCH_VIDEO_URL,
  Link,
  NoteContent,
  NoteKind,
} from '../data/home';

interface HomeProps {
  onSwitchToTerminal: () => void;
  onNavigateResume: () => void;
  onNavigateBlog: () => void;
  projectData?: Array<{ name?: string; stargazers_count?: number }>;
  userData?: { public_repos?: number };
}

type View = 'short' | 'long';

const SECTIONS = ['built', 'work', 'kind words', 'wins', 'off the clock', 'say hi'];
const sectionId = (name: string): string => name.replace(/ /g, '-');

const viewFromHash = (): View =>
  window.location.hash === '' || window.location.hash === '#short' ? 'short' : 'long';

const isExternal = (href: string): boolean => href.startsWith('http');

function TextLink({ label, href }: Link) {
  return isExternal(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  ) : (
    <a href={href}>{label}</a>
  );
}

function QuoteBlock({ text, who, context, link }: Quote) {
  return (
    <figure className={styles.quote}>
      <blockquote>{text}</blockquote>
      <figcaption>
        <strong>{who}</strong> / {context} / <TextLink {...link} />
      </figcaption>
    </figure>
  );
}

// The embed is only mounted once the reader opens it.
function LaunchVideo() {
  const [open, setOpen] = useState(false);
  return (
    <details className={styles.more} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>watch the leadecho launch video (1:28)</summary>
      {open && (
        <div className={styles.video}>
          <iframe
            src={LAUNCH_VIDEO_EMBED}
            title="leadecho launch video on linkedin"
            loading="lazy"
            allowFullScreen
          />
          <a href={LAUNCH_VIDEO_URL} target="_blank" rel="noopener noreferrer">
            open it on linkedin
          </a>
        </div>
      )}
    </details>
  );
}

function Home({
  onSwitchToTerminal,
  onNavigateResume,
  onNavigateBlog,
  projectData,
  userData,
}: HomeProps) {
  const [view, setView] = useState<View>(viewFromHash);
  const [visitors, setVisitors] = useState<number | null>(null);

  useEffect(() => {
    const onHashChange = () => setView(viewFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Switching views starts at the top; a section link scrolls to its section.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [view]);

  useEffect(() => {
    countVisitor().then(setVisitors);
  }, []);

  const stars = (repo: string): number =>
    projectData?.find((p) => p?.name === repo)?.stargazers_count ?? STAR_FALLBACK[repo];
  const totalStars = Object.keys(STAR_FALLBACK).reduce((sum, repo) => sum + stars(repo), 0);
  const repos = userData?.public_repos ?? GITHUB_REPOS_FALLBACK;

  const note = (phrase: string, { link, ...content }: NoteContent) => (
    <Note {...content} link={link && <TextLink {...link} />}>
      {phrase}
    </Note>
  );

  const navigate = (handler: () => void) => (e: React.MouseEvent) => {
    e.preventDefault();
    handler();
  };

  const { contact, experience } = profileData;

  return (
    <div className={styles.page}>
      <header className={styles.bar}>
        <div className={styles.barInner}>
          <a href="#short" className={styles.name}>
            rohan sharma
          </a>
          <nav className={styles.tabs} aria-label="main">
            <a href="#short" aria-current={view === 'short' ? 'page' : undefined}>
              30 seconds
            </a>
            <a href="#long" aria-current={view === 'long' ? 'page' : undefined}>
              everything
            </a>
            <a href="/blogs" onClick={navigate(onNavigateBlog)}>
              blog
            </a>
            <a href="/resume" onClick={navigate(onNavigateResume)}>
              resume
            </a>
            <ColorScheme />
          </nav>
        </div>
      </header>

      {view === 'long' && (
        <nav className={styles.side} aria-label="sections">
          {SECTIONS.map((name) => (
            <a key={name} href={`#${sectionId(name)}`}>
              {name}
            </a>
          ))}
        </nav>
      )}

      <main className={view === 'short' ? styles.columnShort : styles.column}>
        <section className={view === 'short' ? styles.intro : styles.introLong}>
          <p className={styles.prose}>
            hi, i’m rohan. i build things to find out whether they’re worth building: voice
            agents, tools for ai agents, and lately a product that finds your first customers.
            by day i’m {note('an ai builder at utkrusht ai', notes.utkrusht)}; the rest of the
            time i’m {note('chief figuring-out officer at cloakpipe', notes.cloakpipe)}, an
            open-source control plane for ai agents.
          </p>
          <p className={styles.prose}>
            before this i was {note('an early engineer at myclone', notes.myclone)}, building
            voice agents and chasing {note('the pause before they answer', notes.pause)}. in
            december i launched {note('leadecho', notes.leadecho)} on my own, and learned{' '}
            {note('where buyers actually ask for help', notes.buyers)}. most of what i make
            ends up{' '}
            {note('on github', {
              ...notes.github,
              body: `${repos} public repos, and ${totalStars} stars across the five i keep coming back to.`,
            })}
            .
          </p>
          <p className={styles.prose}>
            away from the keyboard i ride bikes and fall down{' '}
            {note('physics rabbit holes', notes.physics)}.
          </p>

          <p className={styles.key}>
            {(Object.keys(noteKinds) as NoteKind[]).map((kind) => (
              <span key={kind} className={styles[kind]}>
                {noteKinds[kind]}
              </span>
            ))}
          </p>

          {view === 'short' && (
            <>
              <QuoteBlock {...quotes[0]} />
              <LaunchVideo />
              <p className={styles.next}>
                that’s the 30 seconds. <a href="#long">read everything</a>,{' '}
                <TextLink label="book a call" href={contact.cal} />, or email{' '}
                <a href={`mailto:${contact.email}`}>{contact.email}</a>.
              </p>
            </>
          )}
        </section>

        {view === 'long' && (
          <>
            <section id="built" className={styles.section}>
              <h2>built</h2>
              <p className={styles.lede}>
                things i made, mostly because i ran into the problem myself.
              </p>
              {projects.map((project) => (
                <article key={project.id} className={styles.project}>
                  <div className={styles.projectHead}>
                    <h3>{project.name}</h3>
                    <span>
                      {project.kind}
                      {project.repo && ` / ${stars(project.repo)} stars`}
                    </span>
                  </div>
                  <p className={styles.pitch}>{project.pitch}</p>
                  <p>{project.body}</p>
                  <p className={styles.links}>
                    {project.links.map((link) => (
                      <TextLink key={link.href} {...link} />
                    ))}
                  </p>
                  {project.outcome && (
                    <details className={styles.more}>
                      <summary>how it went</summary>
                      <p>{project.outcome}</p>
                    </details>
                  )}
                  {project.hasLaunchVideo && <LaunchVideo />}
                </article>
              ))}
              <p className={styles.links}>
                <span>also</span>
                {alsoBuilt.map((link) => (
                  <TextLink key={link.href} {...link} />
                ))}
              </p>
            </section>

            <section id="work" className={styles.section}>
              <h2>work</h2>
              <p className={styles.lede}>newest first. open one to read more.</p>
              <div className={styles.rows}>
                {experience.map((job) => (
                  <details key={job.company} className={styles.row}>
                    <summary>
                      <span>
                        <strong>{job.role}</strong> / {job.company}
                      </span>
                      <span>{job.period}</span>
                    </summary>
                    {job.highlights.slice(0, 3).map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                    <p>
                      <TextLink label={job.url.replace(/^https?:\/\/|\/$/g, '')} href={job.url} />
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section id="kind-words" className={styles.section}>
              <h2>kind words</h2>
              <p className={styles.lede}>from people i’ve worked with, in their words.</p>
              {quotes.map((quote) => (
                <QuoteBlock key={quote.text} {...quote} />
              ))}
            </section>

            <section id="wins" className={styles.section}>
              <h2>wins</h2>
              <p className={styles.lede}>hackathons and selections.</p>
              <div className={styles.rows}>
                {wins.map((win) => (
                  <div key={win.event} className={styles.row}>
                    <div className={styles.rowLine}>
                      <span>
                        <strong>{win.event}</strong> / {win.result}
                      </span>
                      <span>{win.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="off-the-clock" className={styles.section}>
              <h2>off the clock</h2>
              <p>
                chess, mostly rapid; i’m{' '}
                <TextLink label="rawhun on chess.com" href={contact.chess} /> if you want a game.
                bikes, whenever there’s a free morning. and physics rabbit holes: lately
                neutrinos, before that whatever i last couldn’t stop reading about. i also{' '}
                <a href="/blogs" onClick={navigate(onNavigateBlog)}>
                  write up
                </a>{' '}
                most of what i build.
              </p>
            </section>

            <section id="say-hi" className={styles.section}>
              <h2>say hi</h2>
              <p>
                i’m always up for talking about voice ai, agent infrastructure, or the thing
                you’re building.
              </p>
              <p className={styles.sayHi}>
                <a className={styles.cta} href={contact.cal} target="_blank" rel="noopener noreferrer">
                  book a call
                </a>
                <span>or email</span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
            </section>
          </>
        )}
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p className={styles.links}>
            <TextLink label="github" href={contact.github} />
            <TextLink label="x" href={contact.twitter} />
            <TextLink label="linkedin" href={contact.linkedin} />
            <a href={`mailto:${contact.email}`}>email</a>
            <a href="/terminal" onClick={navigate(onSwitchToTerminal)}>
              terminal
            </a>
          </p>
          <p className={styles.footerMeta}>
            {visitors !== null && visitors > 0 && (
              <span>
                {visitors.toLocaleString()} {visitors === 1 ? 'visitor' : 'visitors'} this month
              </span>
            )}
            <a href="/llms.txt">/llms.txt</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
