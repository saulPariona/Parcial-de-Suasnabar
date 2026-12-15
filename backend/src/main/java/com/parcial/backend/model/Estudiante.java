package com.parcial.backend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

@Entity
@Table(name = "estudiantes")
public class Estudiante {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(name = "codigo", nullable = false, unique = true)
    private String codigo;

    @NotBlank
    @Pattern(regexp = "\\d{8}", message = "El DNI debe tener 8 digitos")
    @Column(name = "dni", nullable = false, unique = true, length = 8)
    private String dni;

    @NotBlank
    @Column(name = "nombres", nullable = false)
    private String nombres;

    @NotBlank
    @Column(name = "apellidos", nullable = false)
    private String apellidos;

    @NotBlank
    @Email
    @Column(name = "correo_electronico", nullable = false)
    private String correoElectronico;

    @NotBlank
    @Column(name = "carrera_profesional", nullable = false)
    private String carreraProfesional;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCodigo() { return codigo; }
    public void setCodigo(String codigo) { this.codigo = codigo; }
    public String getDni() { return dni; }
    public void setDni(String dni) { this.dni = dni; }
    public String getNombres() { return nombres; }
    public void setNombres(String nombres) { this.nombres = nombres; }
    public String getApellidos() { return apellidos; }
    public void setApellidos(String apellidos) { this.apellidos = apellidos; }
    public String getCorreoElectronico() { return correoElectronico; }
    public void setCorreoElectronico(String correoElectronico) { this.correoElectronico = correoElectronico; }
    public String getCarreraProfesional() { return carreraProfesional; }
    public void setCarreraProfesional(String carreraProfesional) { this.carreraProfesional = carreraProfesional; }
}
