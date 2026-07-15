import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ArticleCard = ({ article, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ title: article.title, content: article.content });
  
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentForm, setCommentForm] = useState({ author: '', content: '' });

  const fetchComments = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/articles/${article.id}/comments`);
      setComments(res.data);
    } catch (error) {
      console.error("Gagal memuat diskusi", error);
    }
  };

  useEffect(() => {
    if (showComments) {
      fetchComments();
    }
  }, [showComments]);

  const handleSaveEdit = async () => {
    try {
      await axios.put(`http://localhost:8080/api/articles/${article.id}`, editForm);
      setIsEditing(false);
      onUpdate();
      alert("YAY! Materi berhasil diperbarui!");
    } catch (error) {
      alert("Gagal mengupdate materi: " + error.message);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:8080/api/articles/${article.id}/comments`, commentForm);
      setCommentForm({ author: '', content: '' });
      fetchComments();
    } catch (error) {
      alert("Gagal mengirim komentar: " + error.message);
    }
  };

  return (
    <div className="card" style={{ marginBottom: '20px', height: 'max-content' }}>
      {isEditing ? (
        <div>
          <div className="form-group">
            <input 
              type="text" 
              value={editForm.title} 
              onChange={e => setEditForm({...editForm, title: e.target.value})} 
              style={{ background: 'rgba(255,255,255,0.8)', color: '#1b263b', border: '1px solid #023e8a' }}
            />
          </div>
          <div className="form-group">
            <textarea 
              value={editForm.content} 
              onChange={e => setEditForm({...editForm, content: e.target.value})} 
              rows="4"
              style={{ background: 'rgba(255,255,255,0.8)', color: '#1b263b', border: '1px solid #023e8a' }}
            />
          </div>
          <div className="card-actions">
            <button className="card-btn btn-edit-post" onClick={handleSaveEdit}>Save Changes</button>
            <button className="card-btn" onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <div>
          <div className="card-author">BY {article.author}</div>
          <h3 className="card-title">{article.title}</h3>
          <div className="card-content">{article.content}</div>
          
          <div className="card-actions">
            <button className="card-btn" onClick={() => setShowComments(!showComments)}>
              {showComments ? "Hide Discussions" : `Discussions (${comments.length})`}
            </button>
            <button className="card-btn btn-edit-post" onClick={() => setIsEditing(true)}>Edit Post</button>
            <button className="card-btn btn-delete-post" onClick={() => onDelete(article.id)}>Delete Post</button>
          </div>
        </div>
      )}

      {showComments && (
        <div style={{ marginTop: '25px', paddingTop: '20px', borderTop: '1px solid rgba(2, 62, 138, 0.15)' }}>
          <h4 style={{ fontFamily: 'Playfair Display', fontSize: '1.3rem', margin: '0 0 15px 0', color: '#023e8a' }}>Room Discussion</h4>
          
          <div style={{ maxHeight: '180px', overflowY: 'auto', marginBottom: '15px' }}>
            {comments.length === 0 ? (
              <p style={{ fontSize: '0.9rem', color: '#5d6d7e', fontStyle: 'italic' }}>No responses yet. Write yours below!</p>
            ) : (
              comments.map(c => (
                <div key={c.id} style={{ background: 'rgba(255,255,255,0.6)', padding: '10px 15px', borderRadius: '12px', marginBottom: '8px', fontSize: '0.9rem', border: '1px solid rgba(255,255,255,0.5)' }}>
                  <span style={{ color: '#023e8a', fontWeight: '600' }}>{c.author}</span>: {c.content}
                </div>
              ))
            )}
          </div>
          
          <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '8px', flexDirection: 'column' }}>
            <input 
              type="text" 
              placeholder="Your Name" 
              value={commentForm.author} 
              onChange={e => setCommentForm({...commentForm, author: e.target.value})} 
              required 
              style={{ padding: '10px', borderRadius: '10px', border: '1px solid rgba(2,62,138,0.15)', fontSize: '0.85rem' }}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <input 
                type="text" 
                placeholder="Join the discussion..." 
                value={commentForm.content} 
                onChange={e => setCommentForm({...commentForm, content: e.target.value})} 
                required 
                style={{ flex: 1, padding: '10px', borderRadius: '10px', border: '1px solid rgba(2,62,138,0.15)', fontSize: '0.85rem' }}
              />
              <button type="submit" className="card-btn" style={{ marginTop: 0, padding: '0 20px' }}>Reply</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

function Materials() {
  const [articles, setArticles] = useState([]);
  const [formData, setFormData] = useState({ author: '', title: '', content: '' });

  useEffect(() => { fetchArticles(); }, []);

  const fetchArticles = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/articles');
      setArticles(res.data);
    } catch (error) { console.error("Gagal menarik data", error); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/articles', formData);
      alert("YAY! Materi berhasil di-publish ke Database!"); 
      setFormData({ author: '', title: '', content: '' });
      fetchArticles();
    } catch (error) {
      alert("YAH GAGAL: " + (error.message)); 
      console.error("Gagal mengirim data", error);
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure you want to delete this material?')) {
      try {
        await axios.delete(`http://localhost:8080/api/articles/${id}`);
        fetchArticles();
      } catch (error) {
        console.error("Gagal menghapus data", error);
      }
    }
  };

  return (
    <section className="content-section" id="materials">
      <div className="section-header">
        <h2>Our Materials</h2>
        <p>Explore a curated collection of English learning modules and resources shared by members, for members.</p>
      </div>

      <div className="grid-container" style={{ alignItems: 'start' }}>
        {articles.map(article => (
          <ArticleCard 
            key={article.id} 
            article={article} 
            onDelete={handleDelete} 
            onUpdate={fetchArticles} 
          />
        ))}
      </div>

      <div className="bottom-sections" id="form-area">
        <div className="info-section">
          <h2 style={{fontFamily: 'Playfair Display', fontSize: '3rem', margin:'0 0 15px 0', color: 'var(--text-dark)'}}>Let's Discuss</h2>
          <p style={{color: 'var(--text-light)', lineHeight: '1.7', fontSize: '1.1rem', maxWidth: '90%'}}>
            This platform is dedicated to enhancing the English literacy and communication skills of our entire community. Engage, learn, and grow together.
          </p>
        </div>

        <div className="form-section">
          <h2>Publish Today</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group"><input type="text" placeholder="Author Name" value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} required /></div>
            <div className="form-group"><input type="text" placeholder="Material Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required /></div>
            <div className="form-group"><textarea placeholder="Write your content here..." value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} required rows="5" /></div>
            <button type="submit" className="submit-btn">Submit Material</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Materials;