package com.taskservice.tasks.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;

@Configuration
public class CorsConfig {

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(Arrays.asList("http://localhost:4200")); // Autoriser le frontend Angular
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS")); // Méthodes HTTP autorisées
        configuration.setAllowCredentials(true); // Permettre les en-têtes d'authentification (Bearer token)
        configuration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "Accept")); // En-têtes autorisés
        configuration.setExposedHeaders(Arrays.asList("Authorization")); // Exposer l'en-tête Authorization si nécessaire
        configuration.setMaxAge(3600L); // Durée de cache des preflight requests (en secondes)

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration); // Appliquer à tous les endpoints
        return source;
    }
}