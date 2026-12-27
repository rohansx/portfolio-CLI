import React from "react";
import { Helmet } from "react-helmet";
import { SITE } from "../data/seo";

interface SEOProps {
  title: string;
  description: string;
  /** The page's real address, when it isn't the one in the address bar. */
  path?: string;
}

// Keeps the tags right while moving between pages. The first load already has
// them in the HTML (scripts/prerender.js); Helmet takes those over.
const SEO = ({ title, description, path = window.location.pathname }: SEOProps) => {
  const url = SITE + path;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
    </Helmet>
  );
};

export default SEO;
