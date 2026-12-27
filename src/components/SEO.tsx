import React from "react";
import { Helmet } from "react-helmet";
import { SITE } from "../data/seo";

interface SEOProps {
  title: string;
  description: string;
}

// Keeps the tags right while moving between pages. The first load already has
// them in the HTML (scripts/prerender.js); Helmet takes those over.
const SEO = ({ title, description }: SEOProps) => {
  const url = SITE + window.location.pathname;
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
