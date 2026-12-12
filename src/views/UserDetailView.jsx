import { useState, useEffect } from 'react';
import { getPostsByUser } from '../services/api';

export function UserDetailView({ user, onBack }) {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!user) return;

        const fetchUserPosts = async () => {
            try {
                setLoading(true);
                const data = await getPostsByUser(user.id);
                setPosts(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUserPosts();
    }, [user]);

    if (!user) return null;

    return (
        <section>
            <button className="btn btn-secondary mb-1" onClick={onBack}>
                ← Volver a Usuarios
            </button>

            <div className="card user-banner">
                <h2>Publicaciones de {user.name}</h2>
                <p className="text-muted">
                    {user.email} • {user.company?.name}
                </p>
            </div>

            {loading && <p className="status-msg">Cargando publicaciones del usuario...</p>}
            {error && <p className="alert-error">{error}</p>}

            {!loading && !error && posts.length === 0 ? (
                <div className="card empty-state">
                    <h3>Sin publicaciones todavía</h3>
                    <p>Este usuario aún no ha creado ninguna publicación.</p>
                </div>
            ) : (
                <div className="posts-list">
                    {posts.map((post) => (
                        <article key={post.id} className="card post-card">
                            <h3>{post.title}</h3>
                            <p>{post.body}</p>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}
