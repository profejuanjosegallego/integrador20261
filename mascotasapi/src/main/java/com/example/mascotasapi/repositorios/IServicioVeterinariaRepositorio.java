package com.example.mascotasapi.repositorios;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.mascotasapi.modelos.ServicioVeterinaria;

@Repository
public interface IServicioVeterinariaRepositorio extends JpaRepository<ServicioVeterinaria, Integer> {

    //Espacio para crear consultas personalizadas mas adelante

}
