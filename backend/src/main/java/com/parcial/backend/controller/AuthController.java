package com.parcial.backend.controller;

import com.parcial.backend.model.Usuario;
import com.parcial.backend.repository.UsuarioRepository;
import com.parcial.backend.security.JwtService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class AuthController {

    record Credenciales(String username, String password) {}

    private final UsuarioRepository usuarios;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;

    public AuthController(UsuarioRepository usuarios, PasswordEncoder encoder, JwtService jwtService) {
        this.usuarios = usuarios;
        this.encoder = encoder;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Credenciales c) {
        if (c.username() == null || c.username().isBlank() || c.password() == null || c.password().length() < 4) {
            return ResponseEntity.badRequest().body(Map.of("error", "Usuario requerido y contraseña debe tener al menos 4 caracteres"));
        }
        if (usuarios.existsByUsername(c.username())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", "El usuario ya existe"));
        }
        Usuario u = new Usuario();
        u.setUsername(c.username());
        u.setPassword(encoder.encode(c.password()));
        usuarios.save(u);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("mensaje", "Usuario registrado"));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Credenciales c) {
        return usuarios.findByUsername(c.username())
                .filter(u -> encoder.matches(c.password(), u.getPassword()))
                .<ResponseEntity<?>>map(u -> ResponseEntity.ok(Map.of(
                        "token", jwtService.generarToken(u.getUsername()),
                        "username", u.getUsername())))
                .orElse(ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Credenciales incorrectas")));
    }
}
