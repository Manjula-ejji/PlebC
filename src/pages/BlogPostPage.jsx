import { Link, useParams } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogPosts';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];

  return (
    <main className="blog-post-article">
      <Link to="/blog" className="blog-back-link">
        ← All Posts
      </Link>

      <div className="blog-card-meta">
        <div className="blog-avatar">{post.author.charAt(0)}</div>
        <div>
          <div className="blog-author">{post.author}</div>
          <div className="blog-date">
            {post.date} · {post.readTime}
          </div>
        </div>
      </div>

      <h1 className="blog-post-title">{post.title}</h1>

      <img
        src={post.coverImage}
        alt={post.title}
        className="blog-post-cover"
      />

      <div className="blog-post-content">
        {(post.blocks || []).map((block, idx) => {
          if (block.tag === 'H2') return <h2 key={idx}>{block.text}</h2>;
          if (block.tag === 'H3') return <h3 key={idx}>{block.text}</h3>;
          if (block.tag === 'LI') {
            return (
              <p key={idx} style={{ paddingLeft: '16px' }}>
                • {block.text}
              </p>
            );
          }
          return <p key={idx}>{block.text}</p>;
        })}
      </div>
    </main>
  );
}
