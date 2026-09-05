package com.example.demo.config;

import com.example.demo.service.JwtService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    @Autowired
    private JwtService jwtService;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String authHeader = request.getHeader("Authorization");

        /*
         * No JWT supplied.
         * Let Spring Security handle the request normally.
         */
        if (authHeader == null ||
                !authHeader.startsWith("Bearer ")) {

            filterChain.doFilter(request, response);
            return;
        }

        String token = authHeader.substring(7);

        try {

            String username =
                    jwtService.extractUsername(token);

            String role =
                    jwtService.extractRole(token);

            /*
             * Make sure both username and role
             * were successfully extracted.
             */
            if (username != null &&
                    !username.isBlank() &&
                    role != null &&
                    !role.isBlank() &&
                    SecurityContextHolder
                            .getContext()
                            .getAuthentication() == null) {

                /*
                 * Normalize the role.
                 *
                 * Database/JWT should normally contain:
                 *
                 * DISPATCH_MANAGER
                 *
                 * Spring's hasRole("DISPATCH_MANAGER")
                 * expects:
                 *
                 * ROLE_DISPATCH_MANAGER
                 *
                 * If the JWT already contains ROLE_,
                 * don't add it twice.
                 */
                String normalizedRole = role.trim();

                if (normalizedRole.startsWith("ROLE_")) {
                    normalizedRole =
                            normalizedRole.substring(5);
                }

                String authority =
                        "ROLE_" + normalizedRole;

                UsernamePasswordAuthenticationToken authentication =
                        new UsernamePasswordAuthenticationToken(
                                username,
                                null,
                                Collections.singletonList(
                                        new SimpleGrantedAuthority(
                                                authority
                                        )
                                )
                        );

                authentication.setDetails(
                        new WebAuthenticationDetailsSource()
                                .buildDetails(request)
                );

                SecurityContextHolder
                        .getContext()
                        .setAuthentication(authentication);
            }

        } catch (Exception e) {

            /*
             * Invalid/expired JWT.
             *
             * Do not create an authentication object.
             * Spring Security will handle the request.
             */
            SecurityContextHolder
                    .clearContext();
        }

        filterChain.doFilter(request, response);
    }
}