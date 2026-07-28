package com.example.demo.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI customOpenAPI() {

        return new OpenAPI()
                .info(new Info()
                        .title("Delivery Task Management API")
                        .version("1.0")
                        .description("REST APIs for Delivery Task Management System")
                        .contact(new Contact()
                                .name("Monisha")
                                .email("monisha@example.com")));
    }
}