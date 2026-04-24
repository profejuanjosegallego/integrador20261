import { useState, useEffect } from 'react'
import {
    listarServicios,
    crearServicio,
    actualizarServicio,
    eliminarServicio
} from '../servicios/servicioMascotas.js'
import FormularioServicio from './FormularioServicio.jsx'

//Pantalla principal del CRUD de servicios veterinarios.
//Lista los registros del backend, permite crear, editar y eliminar.
export default function PantallaServicios({ alVolver, alIrDashboard }) {

    const [servicios, setServicios] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)
    const [servicioAEditar, setServicioAEditar] = useState(null)

    //carga inicial de los servicios al montar el componente
    useEffect(() => {
        cargarServicios()
    }, [])

    async function cargarServicios() {
        setCargando(true)
        setError(null)
        try {
            const datos = await listarServicios()
            setServicios(datos)
        } catch (excepcion) {
            setError(excepcion.message)
        } finally {
            setCargando(false)
        }
    }

    async function manejarGuardar(datosFormulario) {
        try {
            if (servicioAEditar) {
                await actualizarServicio(servicioAEditar.id, datosFormulario)
            } else {
                await crearServicio(datosFormulario)
            }
            setServicioAEditar(null)
            await cargarServicios()
        } catch (excepcion) {
            setError(excepcion.message)
        }
    }

    async function manejarEliminar(idServicio) {
        const confirmado = window.confirm("Seguro que deseas eliminar este servicio?")
        if (!confirmado) return

        try {
            await eliminarServicio(idServicio)
            await cargarServicios()
        } catch (excepcion) {
            setError(excepcion.message)
        }
    }

    const ingresoTotal = servicios.reduce((suma, item) => suma + (item.costo || 0), 0)

    //icono segun el tipo de servicio, para que la lista sea mas legible
    function iconoDeServicio(nombre) {
        if (nombre === "vacunacion") return "💉"
        if (nombre === "corte uñas") return "✂️"
        if (nombre === "esterilizacion") return "🏥"
        return "🐾"
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">

            {/* Cabecera */}
            <header className="bg-white/90 backdrop-blur border-b border-amber-100 sticky top-0 z-10">
                <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-3xl">🐾</span>
                        <div>
                            <h1 className="text-xl font-bold text-amber-900">Patitas Felices</h1>
                            <p className="text-xs text-gray-500">Panel de servicios veterinarios</p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={alIrDashboard}
                            className="text-sm text-indigo-700 hover:text-indigo-900 font-semibold"
                        >
                            📊 Dashboard
                        </button>
                        <button
                            onClick={alVolver}
                            className="text-sm text-amber-700 hover:text-amber-900 font-semibold"
                        >
                            ← Volver al inicio
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 py-6">

                {/* Resumen */}
                <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-2xl shadow-lg p-6 mb-6">
                    <p className="text-sm opacity-90">Ingresos acumulados</p>
                    <p className="text-4xl font-bold mt-1">
                        ${ingresoTotal.toLocaleString('es-CO')}
                    </p>
                    <p className="text-sm opacity-90 mt-2">
                        {servicios.length} servicio(s) registrado(s) en el sistema
                    </p>
                </div>

                {/* Formulario crear / editar */}
                <FormularioServicio
                    servicioAEditar={servicioAEditar}
                    alGuardar={manejarGuardar}
                    alCancelar={() => setServicioAEditar(null)}
                />

                {/* Mensaje de error */}
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3 mb-4">
                        {error}
                    </div>
                )}

                {/* Listado */}
                <div className="bg-white rounded-2xl shadow-md border border-amber-100">
                    <div className="px-6 py-4 border-b border-amber-100">
                        <h2 className="text-lg font-bold text-amber-900">Servicios registrados</h2>
                    </div>

                    {cargando ? (
                        <p className="p-6 text-gray-500">Cargando servicios...</p>
                    ) : servicios.length === 0 ? (
                        <p className="p-6 text-gray-500">Aun no hay servicios registrados.</p>
                    ) : (
                        <ul className="divide-y divide-amber-50">
                            {servicios.map((item) => (
                                <li
                                    key={item.id}
                                    className="px-6 py-4 flex items-center gap-4 hover:bg-amber-50/50"
                                >
                                    <span className="text-3xl">{iconoDeServicio(item.servicio)}</span>
                                    <div className="flex-1">
                                        <p className="font-semibold text-gray-800 capitalize">{item.servicio}</p>
                                        <p className="text-xs text-gray-500">
                                            Codigo: <span className="uppercase">{item.codigo}</span> · Fecha: {item.fecha}
                                        </p>
                                    </div>
                                    <p className="font-semibold text-amber-700">
                                        ${Number(item.costo).toLocaleString('es-CO')}
                                    </p>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => setServicioAEditar(item)}
                                            className="px-3 py-1 text-xs rounded-lg bg-amber-100 text-amber-800 hover:bg-amber-200"
                                        >
                                            Editar
                                        </button>
                                        <button
                                            onClick={() => manejarEliminar(item.id)}
                                            className="px-3 py-1 text-xs rounded-lg bg-red-100 text-red-700 hover:bg-red-200"
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </main>
        </div>
    )
}
