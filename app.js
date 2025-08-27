async function ObtenerPost () {

    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        const datos = await respuesta.json();
        console.log(datos);
    } catch (error) {
        console.error("Ocurrio un error:",error.message)
    }
}
ObtenerPost();

async function ObtenerComentarios (postId) {

    try {
        const respuesta = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
        const datos = await respuesta.json();
        console.log(datos);
    } catch (error) {
        console.error("Ocurrio un error:",error.message)
    }
}
ObtenerComentarios(1);