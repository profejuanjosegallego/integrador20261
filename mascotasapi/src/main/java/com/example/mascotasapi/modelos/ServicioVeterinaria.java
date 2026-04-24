package com.example.mascotasapi.modelos;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

//Entidad que representa un servicio veterinario ofrecido por la tienda.
//Se mantienen los mismos campos que el DataFrame del proyecto pandas:
//id, servicio, costo, codigo, fecha.
@Entity
@Table(name="servicios_veterinaria")
public class ServicioVeterinaria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    //nombre del servicio: esterilizacion, corte uñas, vacunacion
    private String servicio;

    //costo en pesos del servicio
    private Double costo;

    //codigo interno del servicio: am001, am045, am300
    private String codigo;

    //fecha en la que se presto el servicio
    private LocalDate fecha;


    public ServicioVeterinaria() {
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getServicio() {
        return servicio;
    }

    public void setServicio(String servicio) {
        this.servicio = servicio;
    }

    public Double getCosto() {
        return costo;
    }

    public void setCosto(Double costo) {
        this.costo = costo;
    }

    public String getCodigo() {
        return codigo;
    }

    public void setCodigo(String codigo) {
        this.codigo = codigo;
    }

    public LocalDate getFecha() {
        return fecha;
    }

    public void setFecha(LocalDate fecha) {
        this.fecha = fecha;
    }

}
