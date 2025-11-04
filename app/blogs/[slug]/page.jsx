import { notFound } from "next/navigation";
import ShareButtons from "../components/ShareButtons";
import FollowUs from "@/components/ui/shared/FollowUs";
import styles from "../blog-post.module.css";

async function getBlogBySlug(slug) {
  try {
    console.log("Fetching blog with slug:", slug);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(
      `https://katchintech.com/api/api/blogs/${slug}`,
      {
        signal: controller.signal,
        next: { revalidate: 300 },
        headers: {
          "Cache-Control": "public, s-maxage=300",
        },
      }
    );

    clearTimeout(timeoutId);
    console.log("API Response status:", response.status);

    if (!response.ok) {
      console.log("API response not OK:", response.status, response.statusText);
      return null;
    }

    const data = await response.json();
    console.log("API Response data:", data);

    if (data.success) {
      if (Array.isArray(data.data)) {
        return data.data.length > 0 ? data.data[0] : null;
      } else {
        return data.data;
      }
    }

    return null;
  } catch (error) {
    if (error.name === "AbortError") {
      console.error("Request timed out:", error);
    } else {
      console.error("Error fetching blog:", error);
    }
    return null;
  }
}

async function getAllBlogSlugs() {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(
      `https://katchintech.com/api/api/blogs?limit=50`,
      {
        signal: controller.signal,
        cache: "no-store",
        headers: {
          "Cache-Control": "public, s-maxage=3600",
        },
      }
    );

    clearTimeout(timeoutId);

    if (!response.ok) {
      console.log("Failed to fetch slugs, falling back to empty array");
      return [];
    }

    const data = await response.json();
    return data.success ? data.data.map((blog) => blog.slug) : [];
  } catch (error) {
    console.error("Error fetching blog slugs:", error);
    return [];
  }
}

export async function generateStaticParams() {
  try {
    const slugs = await getAllBlogSlugs();
    console.log(`Generating static params for ${slugs.length} blogs`);

    return slugs.slice(0, 20).map((slug) => ({
      slug: slug,
    }));
  } catch (error) {
    console.error("Error in generateStaticParams:", error);
    return [];
  }
}

export const dynamicParams = true;

export async function generateMetadata({ params }) {
  try {
    const { slug } = await params;
    const blog = await getBlogBySlug(slug);

    if (!blog) {
      return {
        title: "Blog Post Not Found - SwiftEx",
        description: "The requested blog post could not be found.",
      };
    }

    return {
      title: blog.meta?.title || blog.title,
      description: blog.meta?.description || blog.excerpt,
      keywords: blog.meta?.keywords?.join(", "),
      openGraph: {
        title: blog.meta?.title || blog.title,
        description: blog.meta?.description || blog.excerpt,
        images: [blog.featuredImage],
        type: "article",
        publishedTime: blog.publishedAt,
        authors: blog.author
          ? [`${blog.author.name} (${blog.author.email || "KatchinTech Team"})`]
          : [],
      },
      twitter: {
        card: "summary_large_image",
        title: blog.meta?.title || blog.title,
        description: blog.meta?.description || blog.excerpt,
        images: [blog.featuredImage],
      },
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Blog Post - SwiftEx",
      description: "SwiftEx blog post",
    };
  }
}

// Improved date formatting function
const formatDate = (dateString) => {
  if (!dateString) return "Date not available";

  try {
    const date = new Date(dateString);

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return "Invalid date";
    }

    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch (error) {
    console.error("Error formatting date:", error);
    return "Date unavailable";
  }
};

// Function to get author display name
const getAuthorName = (author) => {
  if (!author) return "Anonymous";

  if (typeof author === "string") return author;

  if (author.name) return author.name;

  if (author.firstName && author.lastName) {
    return `${author.firstName} ${author.lastName}`;
  }

  if (author.firstName) return author.firstName;

  if (author.email) {
    // Extract name from email if no name is provided
    const emailName = author.email.split("@")[0];
    return emailName.charAt(0).toUpperCase() + emailName.slice(1);
  }

  return "KatchinTech Team";
};

// Function to estimate reading time if not provided
const calculateReadTime = (content, providedReadTime) => {
  if (providedReadTime && providedReadTime > 0) {
    return providedReadTime;
  }

  if (!content) return 1;

  // Remove HTML tags and count words
  const textContent = content.replace(/<[^>]*>/g, " ");
  const wordCount = textContent
    .split(/\s+/)
    .filter((word) => word.length > 0).length;

  // Average reading speed is 200-250 words per minute
  const readTime = Math.ceil(wordCount / 225);
  return Math.max(1, readTime);
};

export default async function BlogPost({ params }) {
  try {
    const { slug } = await params;
    console.log("Page params slug:", slug);

    const blog = await getBlogBySlug(slug);
    console.log("Fetched blog data:", !!blog);

    if (!blog) {
      console.log("No blog found, calling notFound()");
      notFound();
    }

    const primaryCategory = blog.categories?.[0]?.name || "General";
    const authorName = getAuthorName(blog.author);
    const formattedDate = formatDate(blog.publishedAt);
    const readTime = calculateReadTime(blog.content, blog.readTime);

    return (
      <div className={styles.blogPostContainer}>
        {/* Hero Section */}
        <div className={styles.blogHero}>
          <div className={styles.blogHeroContent}>
            {/* Breadcrumb */}
            <nav className={styles.breadcrumb}>
              <a href="/" className={styles.breadcrumbLink}>
                Home
              </a>
              <span className={styles.breadcrumbSeparator}>›</span>
              <a href="/blogs" className={styles.breadcrumbLink}>
                Blog
              </a>
              <span className={styles.breadcrumbSeparator}>›</span>
              <span className={styles.breadcrumbCurrent}>
                {primaryCategory}
              </span>
            </nav>

            {/* Category Badge */}
            <div className={styles.categoryBadgeContainer}>
              <span className={styles.categoryBadge}>{primaryCategory}</span>
            </div>

            {/* Title */}
            <h1 className={styles.blogTitle}>{blog.title}</h1>

            {/* Meta Information */}
            <div className={styles.blogMeta}>
              <div className={styles.authorInfo}>
                <div className={styles.authorAvatar}>
                  {blog.author?.avatar ? (
                    <img
                      src={blog.author.avatar}
                      alt={authorName}
                      className={styles.authorAvatarImg}
                    />
                  ) : (
                    <div className={styles.authorAvatarPlaceholder}>
                      {authorName.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                <div className={styles.authorDetails}>
                  <span className={styles.authorName}>By {authorName}</span>
                  <div className={styles.blogMetaDetails}>
                    <time
                      className={styles.publishDate}
                      dateTime={blog.publishedAt}
                    >
                      {formattedDate}
                    </time>
                    <span className={styles.metaSeparator}>•</span>
                    <span className={styles.readTime}>{readTime} min read</span>
                    {blog.updatedAt && blog.updatedAt !== blog.publishedAt && (
                      <>
                        <span className={styles.metaSeparator}>•</span>
                        <span className={styles.updatedDate}>
                          Updated {formatDate(blog.updatedAt)}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            {blog.featuredImage && (
              <div className={styles.featuredImageContainer}>
                <img
                  src={blog.featuredImage}
                  alt={blog.title}
                  className={styles.featuredImage}
                  loading="eager"
                />
              </div>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className={styles.blogContentWrapper}>
          <div className={styles.blogLayout}>
            {/* Article Content */}
            <article className={styles.blogArticle}>
              <div className={styles.blogContent}>
                {/* Article Summary */}
                {blog.excerpt && (
                  <div className={styles.articleSummary}>
                    <p>{blog.excerpt}</p>
                  </div>
                )}

                {/* Main Content */}
                <div
                  className={styles.proseContent}
                  dangerouslySetInnerHTML={{ __html: blog.content }}
                />

                {/* Tags Section */}
                {blog.tags && blog.tags.length > 0 && (
                  <div className={styles.tagsSection}>
                    <h3 className={styles.sectionTitle}>Tags</h3>
                    <div className={styles.tagsContainer}>
                      {blog.tags.map((tag, index) => (
                        <span key={index} className={styles.tag}>
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Categories Section */}
                {blog.categories && blog.categories.length > 1 && (
                  <div className={styles.categoriesSection}>
                    <h3 className={styles.sectionTitle}>Categories</h3>
                    <div className={styles.categoriesContainer}>
                      {blog.categories.map((category) => (
                        <span key={category._id} className={styles.categoryTag}>
                          {category.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>

            {/* Sidebar */}
            <aside className={styles.blogSidebar}>
              <div className={styles.sidebarContent}>
                {/* Share Section */}
                <div className={styles.sidebarSection}>
                  <h3 className={styles.sidebarTitle}>Share this post</h3>
                  <ShareButtons
                    url={`https://katchintech.com//blogs/${blog.slug}`}
                    title={blog.title}
                  />
                </div>

                {/* Quick Links */}
                <div className={styles.sidebarSection}>
                  <h3 className={styles.sidebarTitle}>Quick Links</h3>
                  <div className={styles.quickLinks}>
                    <a href="/" className={styles.quickLink}>
                      ← Back to Home
                    </a>
                    <a href="/blogs" className={styles.quickLink}>
                      All Blog Posts
                    </a>
                    {blog.categories?.[0]?.name && (
                      <a
                        href={`/blogs?category=${encodeURIComponent(
                          blog.categories[0].name
                        )}`}
                        className={styles.quickLink}
                      >
                        More in {blog.categories[0].name}
                      </a>
                    )}
                  </div>
                </div>

                <div className={styles.sidebarSection}>
                  <FollowUs />
                </div>

                {/* Author Info */}
                {blog.author && (
                  <div className={styles.sidebarSection}>
                    <h3 className={styles.sidebarTitle}>About the Author</h3>
                    <div className={styles.authorCard}>
                      <div className={styles.authorCardAvatar}>
                        {blog.author.avatar ? (
                          <img
                            src={blog.author.avatar}
                            alt={authorName}
                            className={styles.authorCardImg}
                          />
                        ) : (
                          <div className={styles.authorCardPlaceholder}>
                            {authorName.charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>
                      <div className={styles.authorCardInfo}>
                        <h4 className={styles.authorCardName}>{authorName}</h4>
                        {blog.author.bio && (
                          <p className={styles.authorCardBio}>
                            {blog.author.bio}
                          </p>
                        )}
                        {blog.author.email && (
                          <a
                            href={`mailto:${blog.author.email}`}
                            className={styles.authorCardEmail}
                          >
                            Contact Author
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error in BlogPost component:", error);
    return (
      <div className={styles.errorContainer}>
        <div className={styles.errorContent}>
          <h1 className={styles.errorTitle}>Something went wrong</h1>
          <p className={styles.errorMessage}>
            We're having trouble loading this blog post. Please try again later.
          </p>
          <a href="/blogs" className={styles.errorButton}>
            Back to Blog
          </a>
        </div>
      </div>
    );
  }
}

// Vercel deployment optimizations
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 300;
