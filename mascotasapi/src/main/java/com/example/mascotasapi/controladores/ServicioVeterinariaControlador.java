package com.example.mascotasapi.controladores;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.mascotasapi.modelos.ServicioVeterinaria;
import com.example.mascotasapi.servicios.ServicioVeterinariaServicio;

@RestController
@RequestMapping("/mascotasapi/v1/servicios")
public class ServicioVeterinariaControlador {

    //Inyectar el servicio correspondiente
    @Autowired
    private ServicioVeterinariaServicio servicio;


    //funcion controladora del servicio de guardar un servicio veterinario
    @PostMapping
    public ResponseEntity<?> controladorGuardar(@RequestBody ServicioVeterinaria datos){
        return ResponseEntity.status(HttpStatus.OK).body(
            servicio.guardar_servicio(datos)
        );
    }


    //funcion controladora del servicio de listar todos los servicios
    @GetMapping
    public ResponseEntity<?> controladorListarTodo(){
        return ResponseEntity.status(HttpStatus.OK).body(
            servicio.listar_servicios()
        );
    }


    //funcion controladora del servicio de buscar un servicio por id
    @GetMapping("/{id}")
    public ResponseEntity<?> controladorBuscarPorId(@PathVariable Integer id){
        return ResponseEntity.status(HttpStatus.OK).body(
            servicio.buscar_servicio_por_id(id)
        );
    }


    //funcion controladora del servicio de modificar un servicio
    @PutMapping("/{id}")
    public ResponseEntity<?> controladorModificar(
        @PathVariable Integer id,
        @RequestBody ServicioVeterinaria datos
    ){
        return ResponseEntity.status(HttpStatus.OK).body(
            servicio.modificar_servicio(id, datos)
        );
    }


    //funcion controladora del servicio de eliminar un servicio
    @DeleteMapping("/{id}")
    public ResponseEntity<?> controladorEliminar(@PathVariable Integer id){
        servicio.eliminar_servicio(id);
        return ResponseEntity.status(HttpStatus.OK).body(
            "Servicio veterinario eliminado correctamente"
        );
    }

}
