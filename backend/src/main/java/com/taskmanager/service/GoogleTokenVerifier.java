package com.taskmanager.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtException;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/** Checks that an ID token was signed by Google and issued for this app. */
@Service
public class GoogleTokenVerifier {

    private static final List<String> ISSUERS = List.of("accounts.google.com", "https://accounts.google.com");

    private final String clientId;
    private final JwtDecoder decoder =
            NimbusJwtDecoder.withJwkSetUri("https://www.googleapis.com/oauth2/v3/certs").build();

    public GoogleTokenVerifier(@Value("${app.google.client-id:}") String clientId) {
        this.clientId = clientId;
    }

    public Jwt verify(String idToken) {
        if (clientId.isBlank()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Google sign-in is not configured");
        }
        Jwt jwt;
        try {
            jwt = decoder.decode(idToken); // checks signature and expiry
        } catch (JwtException e) {
            throw invalid();
        }
        if (!ISSUERS.contains(jwt.getClaimAsString("iss"))
                || jwt.getAudience() == null || !jwt.getAudience().contains(clientId)
                || !Boolean.TRUE.equals(jwt.getClaimAsBoolean("email_verified"))
                || jwt.getClaimAsString("email") == null) {
            throw invalid();
        }
        return jwt;
    }

    private static ResponseStatusException invalid() {
        return new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Google sign-in failed");
    }
}
