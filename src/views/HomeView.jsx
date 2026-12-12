export function HomeView({ onNavigate }) {
    return (
        <section className="home-container">
            <div className="hero-card">
                <h1>Gestor de Usuarios y Publicaciones</h1>
                <p>
                    Administra usuarios, consulta sus publicaciones individuales y realiza operaciones
                    de creación, edición y eliminación conectadas a JSONPlaceholder.
                </p>

                <div className="hero-actions">
                    <button className="btn btn-primary btn-lg" onClick={() => onNavigate('users')}>
                        Ver Usuarios
                    </button>
                    <button className="btn btn-outline btn-lg" onClick={() => onNavigate('posts')}>
                        Gestionar Publicaciones
                    </button>
                </div>
            </div>
        </section>
    );
}
