import { useState, useEffect } from 'react';
import { getPosts, createPost, updatePost, deletePost } from '../services/api';
import { PostForm } from '../components/PostForm';

export function PostsView() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingPost, setEditingPost] = useState(null);
    const [feedback, setFeedback] = useState('');

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true);
                const data = await getPosts();
                // Mostramos las primeras 20 para mantener la vista ágil
                setPosts(data.slice(0, 20));
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    const showFeedback = (msg) => {
        setFeedback(msg);
        setTimeout(() => setFeedback(''), 3000);
    };

    const handleCreate = async (newPostData) => {
        try {
            const created = await createPost(newPostData);
            // JSONPlaceholder siempre devuelve id: 101; asignamos uno único local para evitar llaves duplicadas
            const postWithUniqueId = { ...created, id: Date.now() };
            setPosts([postWithUniqueId, ...posts]);
            showFeedback('Publicación creada exitosamente.');
        } catch (err) {
            setError(err.message);
        }
    };

    const handleUpdate = async (updatedData) => {
        try {
            // Si el ID es mayor a 100 (creado localmente), evitamos el error 500 de JSONPlaceholder
            if (editingPost.id <= 100) {
                await updatePost(editingPost.id, updatedData);
            }
            setPosts(
                posts.map((post) =>
                    post.id === editingPost.id ? { ...post, ...updatedData } : post
                )
            );
            setEditingPost(null);
            showFeedback('Publicación actualizada correctamente.');
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deletePost(id);
            setPosts(posts.filter((post) => post.id !== id));
            if (editingPost?.id === id) setEditingPost(null);
            showFeedback('Publicación eliminada.');
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) return <p className="status-msg">Cargando publicaciones...</p>;

    return (
        <section>
            <div className="section-header">
                <h2>Gestión de Publicaciones</h2>
            </div>

            {error && <div className="alert-error">{error}</div>}
            {feedback && <div className="alert-success">{feedback}</div>}

            <PostForm
                initialData={editingPost}
                onSubmit={editingPost ? handleUpdate : handleCreate}
                onCancel={() => setEditingPost(null)}
            />

            <div className="posts-list">
                {posts.map((post) => (
                    <article key={post.id} className="card post-card">
                        <div className="post-meta">Usuario #{post.userId}</div>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                        <div className="post-actions">
                            <button
                                className="btn btn-secondary"
                                onClick={() => {
                                    setEditingPost(post);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                            >
                                Editar
                            </button>
                            <button
                                className="btn btn-danger"
                                onClick={() => handleDelete(post.id)}
                            >
                                Eliminar
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
