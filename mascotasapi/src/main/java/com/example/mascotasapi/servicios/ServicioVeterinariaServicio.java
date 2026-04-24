package com.example.mascotasapi.servicios;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.mascotasapi.modelos.ServicioVeterinaria;
import com.example.mascotasapi.repositorios.IServicioVeterinariaRepositorio;

@Service
public class ServicioVeterinariaServicio {

    @Autowired
    private IServicioVeterinariaRepositorio repositorio;


    //servicio para guardar un nuevo servicio veterinario en bd
    public ServicioVeterinaria guardar_servicio(ServicioVeterinaria datosServicio){

        //validaciones basicas alineadas con el pipeline de pandas
        if(datosServicio.getServicio()==null || datosServicio.getServicio().isBlank()){
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "El nombre del servicio es obligatorio"
            );
        }

        if(datosServicio.getCodigo()==null || datosServicio.getCodigo().isBlank()){
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "El codigo del servicio es obligatorio"
            );
        }

        if(datosServicio.getCosto()==null || datosServicio.getCosto() < 100000){
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "El costo del servicio debe ser mayor o igual a 100000"
            );
        }

        if(datosServicio.getFecha()==null){
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "La fecha del servicio es obligatoria"
            );
        }

        //normalizar los textos igual que en la limpieza del pipeline pandas
        datosServicio.setServicio(datosServicio.getServicio().trim().toLowerCase());
        datosServicio.setCodigo(datosServicio.getCodigo().trim().toLowerCase());

        return repositorio.save(datosServicio);
    }


    //servicio para listar todos los servicios veterinarios
    public List<ServicioVeterinaria> listar_servicios(){
        return repositorio.findAll();
    }


    //servicio para buscar un servicio veterinario por su id
    public ServicioVeterinaria buscar_servicio_por_id(Integer id){
        Optional<ServicioVeterinaria> servicioEncontrado = repositorio.findById(id);
        if(servicioEncontrado.isEmpty()){
            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "No existe un servicio veterinario con ese id"
            );
        }
        return servicioEncontrado.get();
    }


    //servicio para modificar un servicio veterinario en bd
    public ServicioVeterinaria modificar_servicio(Integer id, ServicioVeterinaria datosServicio){

        ServicioVeterinaria servicioActual = buscar_servicio_por_id(id);

        if(datosServicio.getServicio()!=null && !datosServicio.getServicio().isBlank()){
            servicioActual.setServicio(datosServicio.getServicio().trim().toLowerCase());
        }
        if(datosServicio.getCodigo()!=null && !datosServicio.getCodigo().isBlank()){
            servicioActual.setCodigo(datosServicio.getCodigo().trim().toLowerCase());
        }
        if(datosServicio.getCosto()!=null && datosServicio.getCosto() >= 100000){
            servicioActual.setCosto(datosServicio.getCosto());
        }
        if(datosServicio.getFecha()!=null){
            servicioActual.setFecha(datosServicio.getFecha());
        }

        return repositorio.save(servicioActual);
    }


    //servicio para eliminar un servicio veterinario por su id
    public void eliminar_servicio(Integer id){
        ServicioVeterinaria servicioActual = buscar_servicio_por_id(id);
        repositorio.delete(servicioActual);
    }

}
