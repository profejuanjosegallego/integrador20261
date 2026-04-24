import { useState } from 'react'
import LandingPage from './componentes/LandingPage.jsx'
import PantallaServicios from './componentes/PantallaServicios.jsx'
import DashboardAnalitica from './componentes/DashboardAnalitica.jsx'

export default function App() {

    //la app tiene tres vistas: landing, servicios (CRUD) y dashboard de analitica
    //se controla con un estado simple: "landing", "servicios" o "dashboard"
    const [vistaActual, setVistaActual] = useState("landing")

    if (vistaActual === "landing") {
        return (
            <LandingPage
                alIrServicios={() => setVistaActual("servicios")}
                alIrDashboard={() => setVistaActual("dashboard")}
            />
        )
    }

    if (vistaActual === "dashboard") {
        return (
            <DashboardAnalitica
                alVolverLanding={() => setVistaActual("landing")}
                alIrServicios={() => setVistaActual("servicios")}
            />
        )
    }

    return (
        <PantallaServicios
            alVolver={() => setVistaActual("landing")}
            alIrDashboard={() => setVistaActual("dashboard")}
        />
    )
}
