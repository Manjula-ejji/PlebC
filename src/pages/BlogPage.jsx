import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogPosts';

export default function BlogPage() {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [liked, setLiked] = useState({});

  const filtered = BLOG_POSTS.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(query.toLowerCase())
  );

  const toggleLike = (slug) => {
    setLiked((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  return (
    <main className="blog-page">
      <div className="blog-topbar">
        <span className="blog-all-posts">All Posts</span>
        <div className="blog-search-wrap">
          {searchOpen && (
            <input
              type="search"
              className="blog-search-input"
              placeholder="Search posts..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          )}
          <button
            type="button"
            aria-label="Search blog posts"
            onClick={() => setSearchOpen((v) => !v)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>
      </div>

      <div className="blog-list">
        {filtered.map((post) => {
          const isLiked = !!liked[post.slug];
          const likeCount = post.likes + (isLiked ? 1 : 0);

          return (
            <article key={post.slug} className="blog-card">
              <Link to={`/post/${post.slug}`} className="blog-card-img-link">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="blog-card-img"
                />
              </Link>

              <div className="blog-card-body">
                <div>
                  <div className="blog-card-meta">
                    <div className="blog-avatar">
                      {post.author.charAt(0)}
                    </div>
                    <div>
                      <div className="blog-author">{post.author}</div>
                      <div className="blog-date">
                        {post.date} · {post.readTime}
                      </div>
                    </div>
                  </div>

                  <Link to={`/post/${post.slug}`}>
                    <h2 className="blog-card-title">{post.title}</h2>
                  </Link>
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                </div>

                <div className="blog-card-footer">
                  <div className="blog-card-stats">
                    <span>{post.views} views</span>
                    <span>
                      {post.comments} {post.comments === 1 ? 'comment' : 'comments'}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="blog-like-btn"
                    onClick={() => toggleLike(post.slug)}
                    aria-label="Like post"
                  >
                    <span>{likeCount}</span>
                    <span style={{ color: '#e53935' }}>
                      {isLiked ? '♥' : '♡'}
                    </span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
