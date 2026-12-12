import { useState, useEffect } from 'react';

export function PostForm({ initialData, onSubmit, onCancel }) {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [userId, setUserId] = useState('1');
    const [error, setError] = useState('');

    // Si recibimos datos iniciales, estamos en modo edición
    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title || '');
            setBody(initialData.body || '');
            setUserId(String(initialData.userId || '1'));
        } else {
            setTitle('');
            setBody('');
            setUserId('1');
        }
        setError('');
    }, [initialData]);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validación estricta: no permitir campos vacíos ni solo espacios
        if (!title.trim() || !body.trim() || !String(userId).trim()) {
            setError('Todos los campos son obligatorios y no pueden estar vacíos.');
            return;
        }

        setError('');
        onSubmit({
            title: title.trim(),
            body: body.trim(),
            userId: Number(userId),
        });

        // Limpiar formulario si es creación
        if (!initialData) {
            setTitle('');
            setBody('');
        }
    };

    return (
        <form className="card form-card" onSubmit={handleSubmit} noValidate>
            <h3>{initialData ? 'Editar Publicación' : 'Nueva Publicación'}</h3>

            {error && <div className="alert-error">{error}</div>}

            <div className="form-group">
                <label htmlFor="userId">ID de Usuario (1 - 10):</label>
                <input
                    id="userId"
                    type="number"
                    min="1"
                    max="10"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label htmlFor="title">Título:</label>
                <input
                    id="title"
                    type="text"
                    placeholder="Escribe el título de la publicación..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label htmlFor="body">Contenido:</label>
                <textarea
                    id="body"
                    rows="4"
                    placeholder="Escribe el contenido..."
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                />
            </div>

            <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                    {initialData ? 'Guardar Cambios' : 'Crear Publicación'}
                </button>
                {initialData && (
                    <button type="button" className="btn btn-secondary" onClick={onCancel}>
                        Cancelar
                    </button>
                )}
            </div>
        </form>
    );
}
