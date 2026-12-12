import { useState, useEffect } from 'react';
import { getUsers } from '../services/api';

export function UsersView({ onSelectUser }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const data = await getUsers();
                setUsers(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    if (loading) return <p className="status-msg">Cargando usuarios...</p>;
    if (error) return <p className="alert-error">{error}</p>;

    return (
        <section>
            <div className="section-header">
                <h2>Directorio de Usuarios</h2>
                <span className="badge">{users.length} registrados</span>
            </div>

            <div className="grid-cards">
                {users.map((user) => (
                    <article key={user.id} className="card user-card">
                        <h3>{user.name}</h3>
                        <p className="text-muted">
                            <strong>Correo:</strong> {user.email}
                        </p>
                        <p className="text-muted">
                            <strong>Empresa:</strong> {user.company?.name}
                        </p>
                        <button
                            className="btn btn-primary"
                            onClick={() => onSelectUser(user)}
                        >
                            Ver publicaciones
                        </button>
                    </article>
                ))}
            </div>
        </section>
    );
}
