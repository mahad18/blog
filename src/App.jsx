import { Routes, Route, Link, useParams } from 'react-router-dom'

// 1. Static Blog Data
const blogPosts = [
  { id: 1, title: "Getting Started with React", content: "React is component-based! Build reusable UI components easily.", author: "Mahad" },
  { id: 2, title: "Understanding Vite", content: "Vite is faster than Create React App and simplifies development.", author: "Mahad" },
  { id: 3, title: "Mastering Props & State", content: "Props pass data to children, and state manages dynamic data in components.", author: "Mahad" },
  { id: 4, title: "Introduction to Hooks", content: "Hooks allow functional components to have state and side-effects.", author: "Mahad" }
]

// 2. Blog List Component
function BlogList() {
  return (
    <div className="post-grid">
      <h2>Latest Posts by Mahad</h2>
      <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        {blogPosts.map(post => (
          <div key={post.id} style={{
            border: '1px solid var(--border)',
            padding: '30px 20px',
            borderRadius: '12px',
            boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
            textAlign: 'center',
            background: 'var(--bg)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '120px'
          }}>
            <h3 style={{ margin: '0 0 10px', color: 'var(--text-h)' }}>{post.title}</h3>
            <Link to={`/post/${post.id}`} style={{ color: 'var(--accent)', fontWeight: 'bold', textDecoration: 'none' }}>Read Full Post →</Link>
          </div>
        ))}
      </div>
    </div>
  )
}

function PostDetail() {
  const { id } = useParams()
  const post = blogPosts.find(p => p.id === parseInt(id))

  if (!post) return <h2>Post not found!</h2>

  return (
    <div style={{
      padding: '30px',
      borderRadius: '12px',
      boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
      background: 'var(--bg)',
      maxWidth: '800px',
      margin: '20px auto'
    }}>
      {/* Smaller heading */}
      <h2 style={{ marginBottom: '10px', color: 'var(--text-h)', fontSize: '28px' }}>{post.title}</h2>

      <p style={{ fontStyle: 'italic', marginBottom: '20px' }}>By {post.author}</p>
      <hr style={{ marginBottom: '20px', borderColor: 'var(--border)' }} />
      <p style={{ lineHeight: '1.6', color: 'var(--text)' }}>{post.content}</p>
      <Link to="/" style={{ display: 'inline-block', marginTop: '20px', color: 'var(--accent)', fontWeight: 'bold' }}>← Back to Blog</Link>
    </div>
  )
}

// 4. Main App Component
export default function App() {
  return (
    <div className="App" style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <nav style={{ marginBottom: '20px' }}>
        <h1 style={{ marginBottom: '10px', color: 'var(--text-h)' }}>Mahad's Mini Blog</h1>
        <Link to="/" style={{ textDecoration: 'none', color: 'var(--accent)', fontWeight: 'bold' }}>Home</Link>
      </nav>

      <Routes>
        <Route path="/" element={<BlogList />} />
        <Route path="/post/:id" element={<PostDetail />} />
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>
    </div>
  )
}