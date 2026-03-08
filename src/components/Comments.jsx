import { useState, useEffect } from 'react';
import api from '../api/axios';

function Comments({ postId }) {

    const [comments, setComments] = useState([]);
    const [content, setContent] = useState('');
    const [open, setOpen] = useState(false);

    const fetchComments = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await api.get(`/posts/${postId}/comments`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setComments(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (open) {
            fetchComments();
        }
    }, [open]);

    const handleAddComment = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            await api.post(`/posts/${postId}/comments`, {
                content: content,
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setContent('');
            fetchComments();
        } catch (error) {
            console.log(error);
        }
    };

    const handleDeleteComment = async (commentId) => {
        if (!window.confirm('delete comment ?')) return;
        try {
            const token = localStorage.getItem('token');
            await api.delete(`/comments/${commentId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchComments();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="comments-section">
            <span
                className="comments-toggle"
                onClick={() => setOpen(!open)}
            >
                {open ? '▲ Hide comments' : `▼ Comments (${comments.length})`}
            </span>

            {open && (
                <div>
                    <form onSubmit={handleAddComment} className="comment-form">
                        <input
                            type="text"
                            placeholder="Write a comment..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                        <button type="submit" className="comment-btn">
                            Send
                        </button>
                    </form>

                    {comments.length === 0 ? (
                        <p style={{ color: '#aaa', fontSize: '13px' }}>
                            No comments yet
                        </p>
                    ) : (
                        comments.map(comment => (
                            <div className="comment-card" key={comment.id}>
                                <div className="comment-header">
                                    <span className="comment-author">
                                        {comment.user.name}
                                    </span>
                                    <span
                                        className="comment-delete"
                                        onClick={() => handleDeleteComment(comment.id)}
                                    >
                                        ✕
                                    </span>
                                </div>
                                <p className="comment-content">{comment.content}</p>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}

export default Comments;