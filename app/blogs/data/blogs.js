// app/data/blogs.js
export const blogs = [
    {
        id: 1,
        slug: "stablecoin-earn-easy-way-crypto",
        title: "Stablecoin Earn: An Easy Way to Put Your Crypto to Work",
        excerpt: "Grow your stablecoins with daily rewards, full control, and no lock-ups — now available with Stablecoin Earn in Trust Wallet.",
        content: `
        <h1>Introduction</h1>
        <p>Stablecoins have revolutionized the cryptocurrency landscape by offering the stability of traditional currencies with the benefits of blockchain technology. With Trust Wallet's new Stablecoin Earn feature, you can now put your idle stablecoins to work and earn daily rewards.</p>
        
        <h2>What is Stablecoin Earn?</h2>
        <p>Stablecoin Earn is a feature that allows you to earn rewards on your stablecoin holdings without the volatility typically associated with cryptocurrency investments. This service provides:</p>
        <ul>
          <li><strong>Daily rewards</strong> on your stablecoin deposits</li>
          <li><strong>Full control</strong> over your funds</li>
          <li><strong>No lock-up periods</strong> - withdraw anytime</li>
          <li><strong>Secure and reliable</strong> earning mechanism</li>
        </ul>
        
        <h2>Key Benefits</h2>
        <h3>1. Stability and Predictability</h3>
        <p>Unlike other crypto earning mechanisms, Stablecoin Earn provides predictable returns without exposure to price volatility.</p>
        
        <h3>2. Liquidity</h3>
        <p>Your funds remain liquid, meaning you can withdraw them at any time without penalties or waiting periods.</p>
        
        <h3>3. Security</h3>
        <p>Trust Wallet's robust security infrastructure ensures your funds are protected while earning rewards.</p>
        
        <h2>How to Get Started</h2>
        <ol>
          <li><strong>Download Trust Wallet</strong> if you haven't already</li>
          <li><strong>Deposit stablecoins</strong> into your wallet</li>
          <li><strong>Navigate to the Earn section</strong></li>
          <li><strong>Select Stablecoin Earn</strong></li>
          <li><strong>Start earning daily rewards</strong></li>
        </ol>
        
        <h2>Supported Stablecoins</h2>
        <p>Currently, Stablecoin Earn supports major stablecoins including:</p>
        <ul>
          <li>USDT (Tether)</li>
          <li>USDC (USD Coin)</li>
          <li>BUSD (Binance USD)</li>
          <li>DAI (Dai Stablecoin)</li>
        </ul>
        
        <h2>Risk Considerations</h2>
        <p>While stablecoins are generally considered lower risk, it's important to understand:</p>
        <ul>
          <li>Smart contract risks</li>
          <li>Platform risks</li>
          <li>Regulatory changes</li>
        </ul>
        
        <h2>Conclusion</h2>
        <p>Stablecoin Earn represents a significant step forward in making cryptocurrency more accessible and practical for everyday users. By providing a stable, liquid, and secure way to earn rewards, Trust Wallet is helping users maximize the potential of their digital assets.</p>
        <p><strong>Ready to start earning?</strong> Download Trust Wallet today and explore Stablecoin Earn.</p>
      `,
        author: "Trust Wallet Team",
        publishedAt: "2025-05-20",
        category: "Announcements",
        tags: ["stablecoin", "earn", "crypto", "trust-wallet"],
        readTime: "5 min read",
        image: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749192478/unitygamedev_ujtf6q.avif"
    },
    // Add more blog posts here as needed
];

/**
 * Get a blog post by its slug
 * @param {string} slug - The slug of the blog post
 * @returns {Object|null} - The blog post object or null if not found
 */
export function getBlogBySlug(slug) {
    return blogs.find(blog => blog.slug === slug) || null;
}

/**
 * Get all blog slugs for static generation
 * @returns {string[]} - Array of all blog slugs
 */
export function getAllBlogSlugs() {
    return blogs.map(blog => blog.slug);
}

/**
 * Get all blog posts
 * @returns {Object[]} - Array of all blog posts
 */
export function getAllBlogs() {
    return blogs;
}

/**
 * Get blogs by category
 * @param {string} category - The category to filter by
 * @returns {Object[]} - Array of blog posts in the specified category
 */
export function getBlogsByCategory(category) {
    return blogs.filter(blog => blog.category.toLowerCase() === category.toLowerCase());
}

/**
 * Get blogs by tag
 * @param {string} tag - The tag to filter by
 * @returns {Object[]} - Array of blog posts with the specified tag
 */
export function getBlogsByTag(tag) {
    return blogs.filter(blog => blog.tags.includes(tag.toLowerCase()));
}

/**
 * Get recent blog posts
 * @param {number} limit - Number of recent posts to return (default: 5)
 * @returns {Object[]} - Array of recent blog posts
 */
export function getRecentBlogs(limit = 5) {
    return blogs
        .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
        .slice(0, limit);
}