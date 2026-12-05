import { getAllPosts } from "@/lib/blog";
import { industries } from "@/lib/industries-data";

export default function sitemap() {
  const baseUrl = "https://www.digitalthrive.com.ng";

  const staticRoutes = [
    { url: baseUrl, priority: 1.0 },
    { url: `${baseUrl}/services`, priority: 0.9 },
    { url: `${baseUrl}/portfolio`, priority: 0.8 },
    { url: `${baseUrl}/systems`, priority: 0.9 },
    { url: `${baseUrl}/about`, priority: 0.7 },
    { url: `${baseUrl}/contact`, priority: 0.8 },
    { url: `${baseUrl}/blog`, priority: 0.8 },
  ];

  const posts = getAllPosts();
  const blogRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    ...(post.updatedAt ? { lastModified: new Date(post.updatedAt) } : {}),
    priority: 0.7,
  }));

  const industryRoutes = industries.map((industry) => ({
    url: `${baseUrl}/industries/${industry.slug}`,
    priority: 0.8,
  }));

  return [...staticRoutes, ...industryRoutes, ...blogRoutes];
}
