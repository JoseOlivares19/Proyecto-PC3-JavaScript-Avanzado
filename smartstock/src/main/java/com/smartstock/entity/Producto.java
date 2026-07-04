package com.smartstock.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nombre;
    private Double precio;
    private Integer stockActual;
    private Integer ventas7d;
    private Integer descuentoPct;
    private Integer temporada;
    private Integer diasSinReabastecer;
    private Double ratingProducto;
}