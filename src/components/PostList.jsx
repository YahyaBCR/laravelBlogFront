import { useState, useEffect } from 'react';
import api from '../api/axios';
import CreatePost from './CreatePost';
import Comments from './Comments';

function PostList() {

    const [posts, setPosts] = useState([]);
    const [editingPost, setEditingPost] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const [editContent, setEditContent] = useState('');

    const fetchPosts = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await api.get('/posts', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setPosts(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('delete post ?')) return;
        try {
            const token = localStorage.getItem('token');
            await api.delete(`/posts/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchPosts();
        } catch (error) {
            console.log(error);
        }
    };

    const handleEditClick = (post) => {
        setEditingPost(post.id);
        setEditTitle(post.title);
        setEditContent(post.content);
    };

    const handleUpdate = async (id) => {
        try {
            const token = localStorage.getItem('token');
            await api.put(`/posts/${id}`, {
                title: editTitle,
                content: editContent,
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setEditingPost(null);
            fetchPosts();
        } catch (error) {
            console.log(error);
            alert('error updating post');
        }
    };

    return (
        <div>
            <CreatePost onPostCreated={fetchPosts} />

            {posts.length === 0 ? (
                <p style={{ color: '#aaa', textAlign: 'center' }}>
                    No articles yet
                </p>
            ) : (
                posts.map(post => (
                    <div className="post-card" key={post.id}>

                        {editingPost === post.id ? (
                            <div>
                                <input
                                    type="text"
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                />
                                <textarea
                                    value={editContent}
                                    onChange={(e) => setEditContent(e.target.value)}
                                    rows={4}
                                    style={{ marginTop: '12px' }}
                                />
                                <div className="post-actions">
                                    <button
                                        className="edit-btn"
                                        onClick={() => handleUpdate(post.id)}
                                    >
                                        Save
                                    </button>
                                    <button
                                        className="delete-btn"
                                        onClick={() => setEditingPost(null)}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <h3>{post.title}</h3>
                                <p className="post-author">by {post.user.name}</p>
                                <p className="post-content">{post.content}</p>
                                <div className="post-actions">
                                    <button
                                        className="edit-btn"
                                        onClick={() => handleEditClick(post)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(post.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                                <Comments postId={post.id} />
                            </div>
                        )}

                    </div>
                ))
            )}
        </div>
    );
}

export default PostList;