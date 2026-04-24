import { useState, useEffect } from 'react'

//Formulario reutilizable: sirve para crear y editar un servicio veterinario.
//Si recibe servicioAEditar arranca con esos valores.
//Los campos corresponden al mismo modelo del pipeline pandas:
//servicio, costo, codigo, fecha.
export default function FormularioServicio({ servicioAEditar, alGuardar, alCancelar }) {

    const [servicio, setServicio] = useState("esterilizacion")
    const [costo, setCosto] = useState("")
    const [codigo, setCodigo] = useState("am300")
    const [fecha, setFecha] = useState("")

    //opciones alineadas con el pipeline de pandas
    const serviciosDisponibles = ["esterilizacion", "corte uñas", "vacunacion"]
    const codigosDisponibles = ["am001", "am045", "am300"]

    useEffect(() => {
        if (servicioAEditar) {
            setServicio(servicioAEditar.servicio || "esterilizacion")
            setCosto(servicioAEditar.costo || "")
            setCodigo(servicioAEditar.codigo || "am300")
            setFecha(servicioAEditar.fecha || "")
        } else {
            setServicio("esterilizacion")
            setCosto("")
            setCodigo("am300")
            setFecha(new Date().toISOString().slice(0, 10))
        }
    }, [servicioAEditar])

    function manejarEnvio(evento) {
        evento.preventDefault()
        alGuardar({
            servicio,
            costo: parseFloat(costo),
            codigo,
            fecha
        })
    }

    return (
        <form
            onSubmit={manejarEnvio}
            className="bg-white rounded-2xl shadow-md p-6 mb-6 border border-amber-100"
        >
            <h2 className="text-lg font-bold text-amber-900 mb-4">
                {servicioAEditar ? "Editar servicio" : "Registrar nuevo servicio"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de servicio</label>
                    <select
                        value={servicio}
                        onChange={(evento) => setServicio(evento.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                        {serviciosDisponibles.map((opcion) => (
                            <option key={opcion} value={opcion}>{opcion}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Costo ($)</label>
                    <input
                        type="number"
                        step="1"
                        min="100000"
                        value={costo}
                        onChange={(evento) => setCosto(evento.target.value)}
                        placeholder="250000"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Codigo</label>
                    <select
                        value={codigo}
                        onChange={(evento) => setCodigo(evento.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                        {codigosDisponibles.map((opcion) => (
                            <option key={opcion} value={opcion}>{opcion}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Fecha</label>
                    <input
                        type="date"
                        value={fecha}
                        onChange={(evento) => setFecha(evento.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        required
                    />
                </div>

            </div>

            <div className="flex gap-2 justify-end">
                {servicioAEditar && (
                    <button
                        type="button"
                        onClick={alCancelar}
                        className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
                    >
                        Cancelar
                    </button>
                )}
                <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold shadow"
                >
                    {servicioAEditar ? "Guardar cambios" : "Registrar servicio"}
                </button>
            </div>
        </form>
    )
}
