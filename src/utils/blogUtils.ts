import { BlogPost } from "../typings";
import vibeCodingToVulnerability from "../blogs/2024-03-25/vibe-coding-to-vulnerability";
import lucy from "../blogs/2025-08-16/unlocking-brain-potential-lucy-cognitive-enhancement";
import worktrees from "../blogs/2026-02-28/git-worktree-nightmare-made-me-build-workz";
import enterpriseSecurityPain from "../blogs/2026-03-02/enterprise-security-tools-developer-pain";
import leadechoV2 from "../blogs/2026-03-02/leadecho-v2-from-keywords-to-intent";
import promises from "../blogs/2026-03-03/commitment-engine-engineering-commitments-disappear";
import aiAgentWorktrees from "../blogs/2026-03-05/ai-agent-worktrees-none-actually-work";
import privacyProxy from "../blogs/2026-03-05/rag-pipeline-leaking-enterprise-ai-privacy";
import sqliteGraph from "../blogs/2026-03-24/sqlite-as-graph-database-recursive-ctes-semantic-search";
import agentKeys from "../blogs/2026-03-25/ai-agent-api-keys-exposed-structural-fix-wardn";
import leadechoReplies from "../blogs/2026-12-27/leadecho-666-replies-drafted";

// In reading order: the three to start with, then the rest, then the older ones.
export const BLOG_POSTS: BlogPost[] = [
  leadechoReplies,
  sqliteGraph,
  worktrees,
  privacyProxy,
  agentKeys,
  promises,
  aiAgentWorktrees,
  leadechoV2,
  enterpriseSecurityPain,
  lucy,
  vibeCodingToVulnerability,
];

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  return BLOG_POSTS;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  return BLOG_POSTS.find((post) => post.slug === slug) ?? null;
}
