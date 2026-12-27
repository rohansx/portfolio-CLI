import React, { useEffect, useRef, useState } from 'react';
import styles from './Home.module.scss';
import ColorScheme from './ColorScheme';
import LaunchVideo from './LaunchVideo';
import LocalTime from './LocalTime';
import Note from './Note';
import Screenshot from './Screenshot';
import { profileData } from '../data/resume';
import { countVisitor } from '../utils/portfolioApi';
import {
  notes,
  projects,
  alsoBuilt,
  wins,
  questions,
  quotes,
  Quote,
  STAR_FALLBACK,
  GITHUB_REPOS_FALLBACK,
  Link,
  NoteContent,
} from '../data/home';

interface HomeProps {
  onNavigateBlog: () => void;
  projectData?: Array<{ name?: string; stargazers_count?: number }>;
  userData?: { public_repos?: number };
}

type View = 'short' | 'long';

const SECTIONS = ['built', 'work', 'kind words', 'wins', 'figuring out', 'off the clock', 'say hi'];
const sectionId = (name: string): string => name.replace(/ /g, '-');

// The section being read: the last one whose heading is above a line across the
// upper part of the screen. Near the end of the page the line slides to the bottom,
// because the last sections are too short to ever reach the top.
function sectionInView(): string | undefined {
  const height = window.innerHeight;
  const left = document.documentElement.scrollHeight - height - window.scrollY;
  const line = Math.max(height * 0.35, height - left);
  return SECTIONS.filter((name) => {
    const section = document.getElementById(sectionId(name));
    return section && section.getBoundingClientRect().top <= line;
  }).pop();
}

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

function GitHubMark() {
  return (
    <svg className={styles.mark} viewBox="0 0 16 16" role="img" aria-label="on github">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function QuoteBlock({ text, who, profile, context, highlight, link, screenshot }: Quote) {
  const [before, after] = highlight ? context.split(highlight) : [context];
  return (
    <figure className={styles.quote}>
      <blockquote>{text}</blockquote>
      <figcaption>
        {profile?.startsWith('https://github.com/') && <GitHubMark />}
        <strong>{profile ? <TextLink label={who} href={profile} /> : who}</strong> · {before}
        {highlight && <strong>{highlight}</strong>}
        {after} ·{' '}
        {screenshot ? (
          <Screenshot
            label={screenshot.label}
            src={screenshot.src}
            alt={`the original from ${who}`}
          >
            {who} / {screenshot.caption}
            {link && (
              <>
                {' '}
                / <TextLink {...link} />
              </>
            )}
          </Screenshot>
        ) : (
          link && <TextLink {...link} />
        )}
      </figcaption>
    </figure>
  );
}

function Home({
  onNavigateBlog,
  projectData,
  userData,
}: HomeProps) {
  const [view, setView] = useState<View>(viewFromHash);
  const [visitors, setVisitors] = useState<number | null>(null);
  const [section, setSection] = useState<string>();
  const [scrolled, setScrolled] = useState(false);
  const picked = useRef(false); // clicked in the side menu: keep it until the reader scrolls

  useEffect(() => {
    if (view !== 'long') return undefined;
    const update = () => {
      setScrolled(window.scrollY > 0);
      if (!picked.current) setSection(sectionInView());
    };
    const release = () => {
      picked.current = false;
    };
    const inputs = ['wheel', 'touchmove', 'keydown', 'pointerdown'];
    update();
    inputs.forEach((type) => window.addEventListener(type, release, { passive: true }));
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      inputs.forEach((type) => window.removeEventListener(type, release));
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [view]);

  useEffect(() => {
    const onHashChange = () => setView(viewFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Switching views starts at the top; a section link goes to its section. Instantly:
  // a smooth scroll gets cut off when the page is still loading.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    const behavior = 'instant' as ScrollBehavior; // missing from this TypeScript's types
    if (target) {
      target.scrollIntoView({ behavior });
      picked.current = true; // same as clicking it in the side menu
      setSection(SECTIONS.find((name) => sectionId(name) === target.id));
    } else window.scrollTo({ top: 0, behavior });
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
      <header className={styles.bar} data-line={view === 'long' && scrolled}>
        <div className={styles.barInner}>
          <h1 className={styles.nameHeading}>
            <a href="#short" className={styles.name}>
              rohan sharma
            </a>
          </h1>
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
            <ColorScheme />
          </nav>
        </div>
      </header>

      {view === 'long' && (
        <nav className={styles.side} aria-label="sections">
          {SECTIONS.map((name) => (
            <a
              key={name}
              href={`#${sectionId(name)}`}
              aria-current={section === name ? 'location' : undefined}
              onClick={() => {
                picked.current = true;
                setSection(name);
              }}
            >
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
            open-source control plane for ai agents. it won foss hack 2026 and was selected for
            claude for startups by anthropic.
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
            away from the keyboard i ride bikes, play rapid chess and fall down{' '}
            {note('physics rabbit holes', notes.physics)}.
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
                        <strong>
                          {win.href ? <TextLink label={win.event} href={win.href} /> : win.event}
                        </strong>{' '}
                        / {win.result}
                      </span>
                      <span>{win.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="figuring-out" className={styles.section}>
              <h2>things i’m still figuring out</h2>
              <p className={styles.lede}>questions i can’t stop poking at.</p>
              {questions.map(({ ask, body, link }, i) => (
                <details key={ask} className={styles.ask} open={i === 0}>
                  <summary>{ask}</summary>
                  <p>
                    {body}
                    {link && (
                      <>
                        {' '}
                        <TextLink {...link} />
                      </>
                    )}
                  </p>
                </details>
              ))}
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
            <a href="/resume" target="_blank" rel="noreferrer">
              resume
            </a>
          </p>
          <p className={styles.footerMeta}>
            <LocalTime />
            {visitors !== null && visitors > 0 && (
              <span title="this month">
                {visitors.toLocaleString()} {visitors === 1 ? 'visitor' : 'visitors'}
              </span>
            )}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
