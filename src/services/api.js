const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const getUsers = async () => {
    const response = await fetch(`${BASE_URL}/users`);
    if (!response.ok) throw new Error('Error al obtener los usuarios');
    return response.json();
};

export const getPosts = async () => {
    const response = await fetch(`${BASE_URL}/posts`);
    if (!response.ok) throw new Error('Error al obtener las publicaciones');
    return response.json();
};

export const getPostsByUser = async (userId) => {
    const response = await fetch(`${BASE_URL}/posts?userId=${userId}`);
    if (!response.ok) throw new Error('Error al obtener las publicaciones del usuario');
    return response.json();
};

export const createPost = async (postData) => {
    const response = await fetch(`${BASE_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=UTF-8' },
        body: JSON.stringify(postData),
    });
    if (!response.ok) throw new Error('Error al crear la publicación');
    return response.json();
};

export const updatePost = async (id, postData) => {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json; charset=UTF-8' },
        body: JSON.stringify(postData),
    });
    if (!response.ok) throw new Error('Error al actualizar la publicación');
    return response.json();
};

export const deletePost = async (id) => {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Error al eliminar la publicación');
    return true;
};
