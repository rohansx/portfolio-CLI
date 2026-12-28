import React, { useEffect } from 'react';
import home from './Home.module.scss';
import styles from './Blog.module.scss';
import MarkdownRenderer from './MarkdownRenderer';
import SEO from './SEO';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';
import { pages, postTitle } from '../data/seo';
import { BlogPost } from '../typings';
import { BLOG_POSTS } from '../utils/blogUtils';
import { minutesToRead } from '../utils/markdown';
import { incrementBlogViewCount } from '../utils/portfolioApi';

const START_HERE = 3; // the first posts in blogUtils are the ones to start with

// Kept between visits to the list, so going back to it finds the same place
let olderOpen = false;

const postPath = ({ id, slug }: BlogPost): string => `/blogs/${id}/${slug}`;

// In utc, because "2026-03-24" is midnight there and still the 23rd in america
const formatDate = (date: string): string =>
  new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

const facts = (post: BlogPost): string =>
  [
    formatDate(post.date),
    post.updated && `updated ${formatDate(post.updated)}`,
    `${minutesToRead(post.content)} min`,
  ]
    .filter(Boolean)
    .join(' · ');

function PostList({ posts, plain }: { posts: BlogPost[]; plain?: boolean }) {
  return (
    <ul className={styles.list}>
      {posts.map((post) => (
        <li key={post.id}>
          <a href={postPath(post)}>
            <strong>{post.title}</strong>
            {!plain && <span>{post.summary}</span>}
            <small>{facts(post)}</small>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Index() {
  const current = BLOG_POSTS.filter((post) => !post.older);
  return (
    <>
      <SEO {...pages['/blogs']} />
      <h1 className={styles.title}>things i wrote down.</h1>
      <p className={styles.lede}>
        notes from building software, getting things wrong and following a question a little
        further than planned.
      </p>
      <h2 className={styles.section}>start here</h2>
      <PostList posts={current.slice(0, START_HERE)} />
      <h2 className={styles.section}>more writing</h2>
      <PostList posts={current.slice(START_HERE)} />
      <details
        className={styles.older}
        open={olderOpen}
        onToggle={(e) => {
          olderOpen = e.currentTarget.open;
        }}
      >
        <summary>older writing</summary>
        <PostList posts={BLOG_POSTS.filter((post) => post.older)} plain />
      </details>
    </>
  );
}

function Post({ post, next }: { post: BlogPost; next?: BlogPost }) {
  useEffect(() => {
    incrementBlogViewCount(post.id);
  }, [post.id]);

  return (
    <article>
      <SEO title={postTitle(post.title)} description={post.summary} />
      <p className={styles.back}>
        <a href="/blogs">← all writing</a>
      </p>
      <h1 className={styles.title}>{post.title}</h1>
      <p className={styles.facts}>{facts(post)}</p>
      {post.note && <p className={styles.note}>{post.note}</p>}
      <MarkdownRenderer content={post.content} />
      {next && (
        <p className={styles.next}>
          <span>read next, {post.next?.why}:</span>
          <a href={postPath(next)}>{next.title}</a>
        </p>
      )}
    </article>
  );
}

interface BlogPageProps {
  path: string;
}

function BlogPage({ path }: BlogPageProps) {
  const id = path.match(/^\/blogs\/(\d+)/)?.[1];
  const post = BLOG_POSTS.find((p) => p.id === id);

  return (
    <div className={home.page}>
      <SiteHeader current="writing" />
      <main className={`${home.column} ${styles.main}`}>
        {post ? (
          <Post key={post.id} post={post} next={BLOG_POSTS.find((p) => p.id === post.next?.id)} />
        ) : (
          <Index />
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

export default BlogPage;
