import { useState } from 'react';
import api from '../api/axios';

function CreatePost({ onPostCreated }) {

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [open, setOpen] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            await api.post('/posts', {
                title: title,
                content: content,
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTitle('');
            setContent('');
            setOpen(false);
            onPostCreated();

        } catch (error) {
            console.log(error);
            alert('Erreur lors de la création du post');
        }
    };

    return (
        <div style={{ marginBottom: '30px' }}>
            <button onClick={() => setOpen(!open)}>
                {open ? '— Cancel' : '+ New Article'}
            </button>

            {open && (
                <div className="card" style={{ marginTop: '16px' }}>
                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            placeholder="Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                        <textarea
                            placeholder="Content"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            rows={5}
                        />
                        <button type="submit">Publish</button>
                    </form>
                </div>
            )}
        </div>
    );
}

export default CreatePost;