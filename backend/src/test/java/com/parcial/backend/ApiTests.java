package com.parcial.backend;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Pruebas de integracion de la API contra MySQL.
 * Cada prueba se ejecuta en una transaccion que se revierte al final: no deja datos.
 */
@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class ApiTests {

    @Autowired
    MockMvc mvc;

    String token;

    static final String CREDENCIALES = "{\"username\":\"test_user\",\"password\":\"clave123\"}";
    static final String ESTUDIANTE = """
            {"codigo":"T0001","dni":"99999999","nombres":"Ana","apellidos":"Prueba",
             "correoElectronico":"ana@test.pe","carreraProfesional":"Sistemas"}""";

    @BeforeEach
    void registrarYLoguear() throws Exception {
        mvc.perform(post("/register").contentType(MediaType.APPLICATION_JSON).content(CREDENCIALES))
                .andExpect(status().isCreated());
        String body = mvc.perform(post("/login").contentType(MediaType.APPLICATION_JSON).content(CREDENCIALES))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andReturn().getResponse().getContentAsString();
        Matcher m = Pattern.compile("\"token\":\"([^\"]+)\"").matcher(body);
        m.find();
        token = "Bearer " + m.group(1);
    }

    @Test
    void registroDuplicadoDevuelve409() throws Exception {
        mvc.perform(post("/register").contentType(MediaType.APPLICATION_JSON).content(CREDENCIALES))
                .andExpect(status().isConflict());
    }

    @Test
    void loginConClaveIncorrectaDevuelve401() throws Exception {
        mvc.perform(post("/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"test_user\",\"password\":\"mala\"}"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void sinTokenNoSePuedeAccederAStudents() throws Exception {
        mvc.perform(get("/students")).andExpect(status().isUnauthorized());
    }

    @Test
    void tokenFalsoDevuelve401() throws Exception {
        mvc.perform(get("/students").header("Authorization", "Bearer token.falso.123"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void crudCompletoDeEstudiantes() throws Exception {
        // POST
        String creado = mvc.perform(post("/students").header("Authorization", token)
                        .contentType(MediaType.APPLICATION_JSON).content(ESTUDIANTE))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andReturn().getResponse().getContentAsString();
        Matcher m = Pattern.compile("\"id\":(\\d+)").matcher(creado);
        m.find();
        String id = m.group(1);

        // GET
        mvc.perform(get("/students").header("Authorization", token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].codigo", hasItem("T0001")));

        // PUT
        mvc.perform(put("/students/" + id).header("Authorization", token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(ESTUDIANTE.replace("\"Ana\"", "\"Ana Maria\"")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nombres").value("Ana Maria"));

        // DELETE
        mvc.perform(delete("/students/" + id).header("Authorization", token))
                .andExpect(status().isNoContent());
        mvc.perform(delete("/students/" + id).header("Authorization", token))
                .andExpect(status().isNotFound());
    }

    @Test
    void dniInvalidoDevuelve400() throws Exception {
        mvc.perform(post("/students").header("Authorization", token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(ESTUDIANTE.replace("99999999", "123")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").isNotEmpty());
    }
}
