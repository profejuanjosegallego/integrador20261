package com.example.mascotasapi.configuracion;

import java.time.LocalDate;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.example.mascotasapi.modelos.ServicioVeterinaria;
import com.example.mascotasapi.repositorios.IServicioVeterinariaRepositorio;

//Carga datos iniciales al arrancar la aplicacion,
//asi el CRUD del front ya tiene con que jugar sin capturar nada a mano.
@Component
public class CargadorDatosIniciales implements CommandLineRunner {

    @Autowired
    private IServicioVeterinariaRepositorio repositorio;

    @Override
    public void run(String... args) throws Exception {

        if(repositorio.count() > 0){
            return;
        }

        ServicioVeterinaria esterilizacion = new ServicioVeterinaria();
        esterilizacion.setServicio("esterilizacion");
        esterilizacion.setCodigo("am300");
        esterilizacion.setCosto(250000.0);
        esterilizacion.setFecha(LocalDate.of(2026, 1, 10));
        repositorio.save(esterilizacion);

        ServicioVeterinaria corteUnas = new ServicioVeterinaria();
        corteUnas.setServicio("corte uñas");
        corteUnas.setCodigo("am045");
        corteUnas.setCosto(100000.0);
        corteUnas.setFecha(LocalDate.of(2026, 1, 15));
        repositorio.save(corteUnas);

        ServicioVeterinaria vacunacion = new ServicioVeterinaria();
        vacunacion.setServicio("vacunacion");
        vacunacion.setCodigo("am001");
        vacunacion.setCosto(350000.0);
        vacunacion.setFecha(LocalDate.of(2026, 2, 5));
        repositorio.save(vacunacion);

        ServicioVeterinaria vacunacionDos = new ServicioVeterinaria();
        vacunacionDos.setServicio("vacunacion");
        vacunacionDos.setCodigo("am001");
        vacunacionDos.setCosto(350000.0);
        vacunacionDos.setFecha(LocalDate.of(2026, 2, 20));
        repositorio.save(vacunacionDos);

        ServicioVeterinaria esterilizacionDos = new ServicioVeterinaria();
        esterilizacionDos.setServicio("esterilizacion");
        esterilizacionDos.setCodigo("am300");
        esterilizacionDos.setCosto(250000.0);
        esterilizacionDos.setFecha(LocalDate.of(2026, 3, 1));
        repositorio.save(esterilizacionDos);

        System.out.println(">>> Datos iniciales de mascotasapi cargados (5 servicios veterinarios)");
    }

}
