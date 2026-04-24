//Capa de servicios para el recurso "servicios veterinarios".
//Cada funcion es asincrona y consume un endpoint del backend Spring Boot (mascotasapi).
//Los componentes NO llaman fetch directamente, llaman a estas funciones.

const URL_BASE = "http://localhost:8080/mascotasapi/v1/servicios";


//listar todos los servicios veterinarios
export async function listarServicios() {
    const respuesta = await fetch(URL_BASE);

    if (!respuesta.ok) {
        throw new Error("No se pudieron cargar los servicios");
    }

    return await respuesta.json();
}


//crear un servicio veterinario nuevo
export async function crearServicio(datosServicio) {
    const respuesta = await fetch(URL_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datosServicio)
    });

    if (!respuesta.ok) {
        const mensaje = await respuesta.text();
        throw new Error(mensaje || "No se pudo crear el servicio");
    }

    return await respuesta.json();
}


//actualizar un servicio veterinario existente por id
export async function actualizarServicio(idServicio, datosServicio) {
    const respuesta = await fetch(`${URL_BASE}/${idServicio}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datosServicio)
    });

    if (!respuesta.ok) {
        const mensaje = await respuesta.text();
        throw new Error(mensaje || "No se pudo actualizar el servicio");
    }

    return await respuesta.json();
}


//eliminar un servicio veterinario por id
export async function eliminarServicio(idServicio) {
    const respuesta = await fetch(`${URL_BASE}/${idServicio}`, {
        method: "DELETE"
    });

    if (!respuesta.ok) {
        const mensaje = await respuesta.text();
        throw new Error(mensaje || "No se pudo eliminar el servicio");
    }

    return true;
}
