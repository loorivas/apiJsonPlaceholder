export function Navbar({ currentView, onNavigate }) {
    return (
        <nav className="navbar">
            <div className="navbar-brand" onClick={() => onNavigate('home')}>
                Panel JSONPlaceholder
            </div>
            <div className="navbar-links">
                <button
                    className={`nav-btn ${currentView === 'home' ? 'active' : ''}`}
                    onClick={() => onNavigate('home')}
                >
                    Inicio
                </button>
                <button
                    className={`nav-btn ${currentView === 'users' ? 'active' : ''}`}
                    onClick={() => onNavigate('users')}
                >
                    Usuarios
                </button>
                <button
                    className={`nav-btn ${currentView === 'posts' ? 'active' : ''}`}
                    onClick={() => onNavigate('posts')}
                >
                    Publicaciones
                </button>
            </div>
        </nav>
    );
}
