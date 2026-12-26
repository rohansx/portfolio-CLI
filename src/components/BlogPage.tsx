import React, { useEffect, useState } from "react";
import { BlogPost } from "../typings";
import blogPostsModule from "../blogs";
import styles from "../App/App.module.scss";
import MarkdownRenderer from "./MarkdownRenderer";
import SEO from "./SEO";
import {
  getAllBlogViewCounts,
  incrementBlogViewCount,
} from "../utils/portfolioApi";
import { MDXProvider } from "@mdx-js/react";
import Tweet from "./Tweet";
import ColorScheme from "./ColorScheme";

// Short, plain titles for the index. The post keeps its full title.
const LIST_TITLES: Record<string, string> = {
  "13": "agents shouldn't hold your api keys",
  "12": "sqlite as a graph database",
  "11": "your rag pipeline leaks private data",
  "10": "agent tools create worktrees, then leave them broken",
  "9": "engineering commitments die in slack",
  "8": "leadecho v2: from keywords to intent",
  "7": "why developers hate enterprise security tools",
  "6": "the git worktree mess that made me build workz",
  "5": "the science behind lucy and real cognitive enhancement",
  "4": "vibe coding and the vulnerabilities it ships",
};

// Below this a view count says nothing, so it isn't shown.
const MIN_VIEWS_SHOWN = 25;

// MDX components to enhance the MDX rendering
const mdxComponents = {
  wrapper: (props: any) => <div className={styles.mdxWrapper} {...props} />,
  Tweet: Tweet, // Pass our custom Tweet component to MDX
  // You can add more custom components here
};

interface BlogPageProps {
  onClose: () => void;
}

const BlogPage: React.FC<BlogPageProps> = ({ onClose }) => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [viewCounts, setViewCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load blog posts
    const loadPosts = async () => {
      try {
        const posts = await blogPostsModule.getBlogPosts();
        setBlogPosts(posts);

        // Load all view counts in one request
        const counts = await getAllBlogViewCounts();
        setViewCounts(counts);

        // Check if there's a post ID in the URL
        const match = window.location.pathname.match(
          /\/blogs\/(\d+)\/([a-z0-9-]+)/
        );
        if (match && match[1] && match[2]) {
          const postId = match[1];
          const post = posts.find((p) => p.id === postId);
          if (post) {
            setSelectedPost(post);
            // Increment view count
            const newCount = await incrementBlogViewCount(post.id);
            setViewCounts((prev) => ({ ...prev, [post.id]: newCount }));
          }
        }
      } catch (error) {
        console.error("Error loading blog posts:", error);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post);
    window.history.pushState(
      { id: post.id },
      "",
      `/blogs/${post.id}/${post.slug}`
    );

    // Increment view count
    incrementBlogViewCount(post.id).then((newCount) => {
      setViewCounts((prev) => ({ ...prev, [post.id]: newCount }));
    });
  };

  const handleBackClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setSelectedPost(null);
    window.history.pushState({}, "", "/blogs");
  };

  // Sort posts by date (newest first)
  const sortedBlogPosts = [...blogPosts].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  // Format date to be more readable
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "short",
      day: "numeric",
    };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  const listTitle = (post: BlogPost) => LIST_TITLES[post.id] || post.title;

  const monthYear = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });

  const renderFooter = () => (
    <div className={styles.blogFooter}>
      <a href="https://github.com/rohansx" target="_blank" rel="noopener noreferrer">
        github
      </a>
      <a href="https://x.com/rohansxd" target="_blank" rel="noopener noreferrer">
        x
      </a>
      <a href="mailto:hello@rohan.sh">email</a>
      <ColorScheme />
    </div>
  );

  if (loading) {
    return (
      <div className={styles.wrapperBlog}>
        <div className={styles.blogContainer}>
          <p>Loading blog posts...</p>
        </div>
      </div>
    );
  }

  if (selectedPost) {
    // the next older post, wrapping round to the newest
    const position = sortedBlogPosts.findIndex((p) => p.id === selectedPost.id);
    const nextPost =
      sortedBlogPosts.length > 1
        ? sortedBlogPosts[(position + 1) % sortedBlogPosts.length]
        : null;

    return (
      <div className={styles.wrapperBlog}>
        <SEO
          title={`${selectedPost.title} | Blog`}
          description={selectedPost.summary}
          image="https://avatars.githubusercontent.com/u/33249782?s=400&u=525a383fc9930aa547c76dfc0579ed44be306c86&v=4"
          url={window.location.href}
        />
        <div className={styles.blogContainer}>
          <div className={styles.blogHeader}>
            <a href="/blogs" onClick={handleBackClick}>
              ← blog
            </a>
            <h1 className={styles.blogTitle}>{selectedPost.title}</h1>
            <p className={styles.blogDate}>
              {formatDate(selectedPost.date)}
              {(viewCounts[selectedPost.id] || 0) >= MIN_VIEWS_SHOWN &&
                ` / ${viewCounts[selectedPost.id]} views`}
            </p>
          </div>

          {selectedPost.isMDX && selectedPost.component ? (
            <MDXProvider components={mdxComponents}>
              <div className={styles.markdownContent}>
                {React.createElement(selectedPost.component)}
              </div>
            </MDXProvider>
          ) : (
            <MarkdownRenderer content={selectedPost.content} />
          )}

          {nextPost && (
            <p className={styles.blogNext}>
              next:{" "}
              <a
                href={`/blogs/${nextPost.id}/${nextPost.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  handlePostClick(nextPost);
                  document.querySelector(`.${styles.wrapperBlog}`)?.scrollTo(0, 0);
                }}
              >
                {listTitle(nextPost)}
              </a>
            </p>
          )}

          {renderFooter()}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrapperBlog}>
      <SEO
        title="Blog | Rohan Sharma"
        description="Write-ups of things Rohan Sharma built: agent infrastructure, voice AI and developer tools."
        image="https://avatars.githubusercontent.com/u/33249782?s=400&u=525a383fc9930aa547c76dfc0579ed44be306c86&v=4"
        url={window.location.href}
      />
      <div className={styles.blogContainer}>
        <div className={styles.blogHeader}>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onClose();
            }}
          >
            ← rohan sharma
          </a>
          <h1 className={styles.blogTitle}>blog</h1>
          <p className={styles.blogDate}>
            write-ups of things i built and what broke along the way.
          </p>
        </div>

        <ul className={styles.blogList}>
          {sortedBlogPosts.map((post) => (
            <li key={post.id}>
              <a
                href={`/blogs/${post.id}/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  handlePostClick(post);
                }}
              >
                {listTitle(post)}
              </a>
              <span>
                {(viewCounts[post.id] || 0) >= MIN_VIEWS_SHOWN &&
                  `${viewCounts[post.id]} views / `}
                {monthYear(post.date)}
              </span>
            </li>
          ))}
        </ul>
        {renderFooter()}
      </div>
    </div>
  );
};

export default BlogPage;
