import { useEffect } from "react";

interface MetaProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
}

const Meta = ({
  title = "Rhydigm | Creative Video & Music Production",
  description = "Rhydigm creates compelling visual stories through video and music production, specializing in corporate branding and creative communication design.",
  keywords = "video production, music production, storytelling, rhythm, paradigm, creative, communication design, visual storytelling, branding, corporate branding, advertising",
  ogImage = "/og-image.svg",
}: MetaProps) => {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update meta tags
    const metaTags = {
      description,
      keywords,
      "og:title": title,
      "og:description": description,
      "og:image": ogImage,
      "og:type": "website",
      "twitter:card": "summary_large_image",
      "twitter:title": title,
      "twitter:description": description,
      "twitter:image": ogImage,
    };

    // Update or create meta tags
    Object.entries(metaTags).forEach(([name, content]) => {
      let metaTag =
        document.querySelector(`meta[name="${name}"]`) ||
        document.querySelector(`meta[property="${name}"]`);

      if (!metaTag) {
        metaTag = document.createElement("meta");
        if (name.startsWith("og:") || name.startsWith("twitter:")) {
          metaTag.setAttribute("property", name);
        } else {
          metaTag.setAttribute("name", name);
        }
        document.head.appendChild(metaTag);
      }

      metaTag.setAttribute("content", content);
    });
  }, [title, description, keywords, ogImage]);

  return null;
};

export default Meta;
