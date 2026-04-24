//Dashboard de analitica de la tienda de mascotas.
//Las imagenes son generadas por el pipeline de pandas (matplotlib)
//y copiadas a public/dashboard/ por el script de sincronizacion.
//Vite sirve automaticamente todo lo que este en public/ como recursos estaticos,
//por eso aca solo tenemos que apuntar a /dashboard/nombre_archivo.png
export default function DashboardAnalitica({ alVolverLanding, alIrServicios }) {

    //metadata de cada grafica: titulo, descripcion y nombre de archivo
    //el nombre coincide con el que deja graficas.py en salidas/
    const graficas = [
        {
            archivo: "01_cantidad_por_servicio.png",
            titulo: "Cantidad de servicios por tipo",
            descripcion: "Cuantos servicios de cada tipo se han realizado. Util para ver la demanda.",
            tipo: "Barras"
        },
        {
            archivo: "02_ingreso_por_servicio.png",
            titulo: "Ingreso total por tipo de servicio",
            descripcion: "Muestra cual servicio aporta mas ingresos al negocio.",
            tipo: "Barras"
        },
        {
            archivo: "03_costo_promedio_por_servicio.png",
            titulo: "Costo promedio por tipo de servicio",
            descripcion: "Precio promedio cobrado por cada tipo de atencion.",
            tipo: "Barras"
        },
        {
            archivo: "04_participacion_por_codigo.png",
            titulo: "Participacion por codigo de servicio",
            descripcion: "Distribucion porcentual de los codigos internos (AM001, AM045, AM300).",
            tipo: "Torta"
        },
        {
            archivo: "05_ingreso_por_mes.png",
            titulo: "Evolucion del ingreso por mes",
            descripcion: "Serie de tiempo del ingreso mensual acumulado.",
            tipo: "Linea"
        }
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50">

            {/* Cabecera */}
            <header className="bg-white/90 backdrop-blur border-b border-amber-100 sticky top-0 z-10">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-3xl">📊</span>
                        <div>
                            <h1 className="text-xl font-bold text-amber-900">Dashboard de Analitica</h1>
                            <p className="text-xs text-gray-500">Patitas Felices · Datos generados con Python + pandas</p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={alIrServicios}
                            className="text-sm text-amber-700 hover:text-amber-900 font-semibold"
                        >
                            Ir al CRUD
                        </button>
                        <button
                            onClick={alVolverLanding}
                            className="text-sm text-gray-600 hover:text-gray-900 font-semibold"
                        >
                            ← Inicio
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 py-8">

                {/* Introduccion */}
                <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl shadow-lg p-8 mb-8">
                    <p className="text-sm opacity-90 uppercase tracking-wide">Analitica del negocio</p>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2">
                        Cinco miradas a los datos de la tienda
                    </h2>
                    <p className="mt-3 opacity-90 max-w-3xl">
                        Las graficas las produce el pipeline de pandas (etapas de descripcion, queries y matplotlib)
                        y se publican aqui como recursos estaticos. Para refrescarlas, corre
                        <code className="bg-white/20 px-2 py-0.5 rounded mx-1 text-sm">python main.py</code>
                        dentro del proyecto <code className="bg-white/20 px-2 py-0.5 rounded text-sm">muestraintegradornt20261</code>.
                    </p>
                </section>

                {/* Grid de graficas */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {graficas.map((grafica) => (
                        <article
                            key={grafica.archivo}
                            className="bg-white rounded-2xl shadow-md border border-amber-100 overflow-hidden hover:shadow-xl transition"
                        >
                            <div className="p-5 border-b border-amber-100 flex items-start justify-between gap-3">
                                <div>
                                    <h3 className="font-bold text-gray-900">{grafica.titulo}</h3>
                                    <p className="text-sm text-gray-500 mt-1">{grafica.descripcion}</p>
                                </div>
                                <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-1 rounded-full whitespace-nowrap">
                                    {grafica.tipo}
                                </span>
                            </div>
                            <div className="bg-slate-50 p-4 flex items-center justify-center">
                                <img
                                    src={`/dashboard/${grafica.archivo}`}
                                    alt={grafica.titulo}
                                    className="max-w-full h-auto rounded-lg"
                                    onError={(evento) => {
                                        evento.target.style.display = "none"
                                        evento.target.nextSibling.style.display = "block"
                                    }}
                                />
                                <div
                                    className="hidden text-center text-sm text-gray-500 py-10"
                                >
                                    <p className="text-3xl mb-2">📭</p>
                                    <p>La grafica aun no ha sido generada.</p>
                                    <p className="text-xs mt-1">Corre <code>python main.py</code> en el proyecto pandas.</p>
                                </div>
                            </div>
                        </article>
                    ))}
                </section>

                {/* Nota final */}
                <section className="mt-10 bg-amber-50 border border-amber-200 rounded-2xl p-6 text-sm text-amber-900">
                    <p className="font-semibold mb-1">💡 Como funciona la integracion Python → React</p>
                    <ol className="list-decimal list-inside space-y-1 opacity-90">
                        <li><strong>Python</strong> simula, limpia, describe, consulta y grafica los datos.</li>
                        <li>Las imagenes quedan en <code>muestraintegradornt20261/salidas/</code>.</li>
                        <li>El script <code>sincronizacion.py</code> las copia a <code>mascotasfront/public/dashboard/</code>.</li>
                        <li>Vite sirve esa carpeta como estatica y React la muestra aqui.</li>
                    </ol>
                </section>
            </main>
        </div>
    )
}
