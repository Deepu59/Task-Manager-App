package com.taskmanager;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:testdb")
@AutoConfigureMockMvc
class AuthFlowTest {

    @Autowired
    MockMvc mvc;

    @Autowired
    ObjectMapper json;

    private String register(String email) throws Exception {
        String body = """
                {"name":"Test","email":"%s","password":"password123"}""".formatted(email);
        String response = mvc.perform(post("/auth/register").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        return "Bearer " + json.readTree(response).get("token").asText();
    }

    @Test
    void usersCanOnlyReachTheirOwnTasks() throws Exception {
        mvc.perform(get("/tasks")).andExpect(status().isUnauthorized());

        String alice = register("alice@example.com");
        String bob = register("bob@example.com");

        String created = mvc.perform(post("/tasks").header("Authorization", alice)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"title":"Private","date":"2026-12-30"}"""))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        long id = json.readTree(created).get("id").asLong();

        mvc.perform(get("/tasks").header("Authorization", bob))
                .andExpect(status().isOk())
                .andExpect(content().json("[]"));
        mvc.perform(delete("/tasks/" + id).header("Authorization", bob))
                .andExpect(status().isNotFound());
        mvc.perform(delete("/tasks/" + id).header("Authorization", alice))
                .andExpect(status().isNoContent());
    }
}
