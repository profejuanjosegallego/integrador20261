//Landing page profesional de la tienda de mascotas "Patitas Felices".
//Es la primera pantalla que ve el usuario: hero, servicios, estadisticas y CTA.
//El boton principal dispara alEntrar() para pasar al CRUD.
export default function LandingPage({ alIrServicios, alIrDashboard }) {

    const serviciosDestacados = [
        {
            emoji: "💉",
            titulo: "Vacunacion",
            descripcion: "Esquemas completos para perros y gatos. Codigo AM001.",
            costo: "Desde $350.000"
        },
        {
            emoji: "✂️",
            titulo: "Corte de uñas",
            descripcion: "Higiene y comodidad para tu mascota. Codigo AM045.",
            costo: "Desde $100.000"
        },
        {
            emoji: "🏥",
            titulo: "Esterilizacion",
            descripcion: "Cirugia segura con seguimiento postoperatorio. Codigo AM300.",
            costo: "Desde $250.000"
        }
    ]

    const indicadores = [
        { numero: "2.500+", texto: "Mascotas atendidas" },
        { numero: "12", texto: "Años de experiencia" },
        { numero: "4.9 ★", texto: "Calificacion promedio" },
        { numero: "24/7", texto: "Linea de urgencias" }
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">

            {/* Barra de navegacion */}
            <nav className="bg-white/80 backdrop-blur border-b border-amber-100 sticky top-0 z-10">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-3xl">🐾</span>
                        <span className="text-xl font-bold text-amber-900">Patitas Felices</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
                        <a href="#servicios" className="hover:text-amber-600">Servicios</a>
                        <a href="#nosotros" className="hover:text-amber-600">Nosotros</a>
                        <a href="#contacto" className="hover:text-amber-600">Contacto</a>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={alIrDashboard}
                            className="hidden sm:inline-block bg-white border border-amber-300 hover:bg-amber-50 text-amber-800 text-sm font-semibold px-4 py-2 rounded-lg shadow-sm transition"
                        >
                            📊 Dashboard
                        </button>
                        <button
                            onClick={alIrServicios}
                            className="bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-md transition"
                        >
                            Administrar servicios
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-10 items-center">
                <div>
                    <span className="inline-block bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                        🎉 Nuevos horarios extendidos
                    </span>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                        Cuidamos a tu mascota como parte de la
                        <span className="text-amber-600"> familia</span>
                    </h1>
                    <p className="mt-6 text-lg text-gray-600">
                        En Patitas Felices ofrecemos servicios veterinarios profesionales:
                        vacunacion, esterilizacion, corte de uñas y mucho mas. Con un equipo
                        comprometido y precios justos.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <button
                            onClick={alIrServicios}
                            className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition"
                        >
                            Ver y gestionar servicios →
                        </button>
                        <button
                            onClick={alIrDashboard}
                            className="bg-white hover:bg-amber-50 text-amber-800 border border-amber-200 font-semibold px-6 py-3 rounded-xl transition"
                        >
                            📊 Ver analitica
                        </button>
                    </div>
                </div>

                <div className="relative">
                    <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl shadow-2xl p-10 text-white">
                        <div className="text-8xl mb-4">🐶🐱</div>
                        <p className="text-2xl font-bold">
                            Agenda en linea, atencion con amor
                        </p>
                        <p className="mt-2 opacity-90">
                            Tu mascota feliz, tu tranquilidad garantizada.
                        </p>
                    </div>
                    <div className="absolute -bottom-6 -left-6 bg-white shadow-xl rounded-2xl px-5 py-4 flex items-center gap-3">
                        <span className="text-3xl">⭐</span>
                        <div>
                            <p className="font-bold text-gray-900">4.9 / 5.0</p>
                            <p className="text-xs text-gray-500">+1.200 reseñas</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Indicadores */}
            <section className="max-w-6xl mx-auto px-6 pb-16">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {indicadores.map((indicador) => (
                        <div
                            key={indicador.texto}
                            className="bg-white rounded-2xl shadow-md p-6 text-center border border-amber-100"
                        >
                            <p className="text-3xl font-extrabold text-amber-600">{indicador.numero}</p>
                            <p className="text-sm text-gray-500 mt-1">{indicador.texto}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Servicios destacados */}
            <section id="servicios" className="bg-white py-20">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <p className="text-amber-600 font-semibold uppercase tracking-wide text-sm">Nuestros servicios</p>
                        <h2 className="text-4xl font-bold text-gray-900 mt-2">Todo lo que tu mascota necesita</h2>
                        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                            Estos son los servicios que ya tenemos cargados en el sistema.
                            Desde el panel de administracion puedes crear nuevos, editarlos o eliminarlos.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {serviciosDestacados.map((item) => (
                            <div
                                key={item.titulo}
                                className="group bg-gradient-to-br from-white to-amber-50 rounded-2xl shadow-md hover:shadow-xl border border-amber-100 p-8 transition"
                            >
                                <div className="text-5xl mb-4">{item.emoji}</div>
                                <h3 className="text-xl font-bold text-gray-900">{item.titulo}</h3>
                                <p className="text-gray-600 mt-2 text-sm">{item.descripcion}</p>
                                <p className="mt-4 text-amber-600 font-semibold">{item.costo}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Seccion nosotros */}
            <section id="nosotros" className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
                <div className="bg-gradient-to-br from-orange-400 to-amber-500 rounded-3xl p-10 text-white shadow-xl">
                    <div className="text-7xl">🦴</div>
                    <h3 className="text-3xl font-bold mt-4">Un equipo apasionado</h3>
                    <p className="mt-3 opacity-90">
                        Medicos veterinarios certificados, auxiliares con vocacion
                        y las mejores instalaciones de la ciudad.
                    </p>
                </div>
                <div>
                    <h2 className="text-4xl font-bold text-gray-900">Nuestra promesa</h2>
                    <p className="text-gray-600 mt-4">
                        Creemos que cada mascota merece un trato unico. Por eso acompañamos a cada
                        familia en la toma de decisiones, con diagnosticos claros y planes de atencion
                        a la medida.
                    </p>
                    <ul className="mt-6 space-y-3">
                        <li className="flex items-start gap-3">
                            <span className="text-amber-600 text-xl">✓</span>
                            <span className="text-gray-700">Atencion personalizada y seguimiento post-servicio</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-amber-600 text-xl">✓</span>
                            <span className="text-gray-700">Precios transparentes desde el primer dia</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-amber-600 text-xl">✓</span>
                            <span className="text-gray-700">Historia clinica digital para tu mascota</span>
                        </li>
                    </ul>
                </div>
            </section>

            {/* CTA final */}
            <section id="contacto" className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-16">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold">Listo para gestionar tus servicios?</h2>
                    <p className="mt-3 opacity-90">
                        Entra al panel y crea, edita o elimina servicios veterinarios en segundos.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3 justify-center">
                        <button
                            onClick={alIrServicios}
                            className="bg-white text-amber-700 font-bold px-8 py-3 rounded-xl shadow-lg hover:shadow-2xl transition"
                        >
                            Ir al panel de administracion →
                        </button>
                        <button
                            onClick={alIrDashboard}
                            className="bg-amber-900/30 hover:bg-amber-900/50 text-white font-bold px-8 py-3 rounded-xl border border-white/40 transition"
                        >
                            📊 Dashboard de analitica
                        </button>
                    </div>
                </div>
            </section>

            {/* Pie */}
            <footer className="bg-amber-950 text-amber-100 py-8">
                <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">🐾</span>
                        <span className="font-semibold">Patitas Felices</span>
                    </div>
                    <p className="opacity-80">© 2026 Tienda de mascotas. Muestra integrador NT20261.</p>
                </div>
            </footer>
        </div>
    )
}
