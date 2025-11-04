package com.assessment.quizapp.config;

import com.assessment.quizapp.model.User;
import com.assessment.quizapp.repository.UserRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;

@Component
public class CustomAuthenticationFilter extends OncePerRequestFilter {

    @Autowired
    private UserRepository userRepository;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        
        // Skip authentication for public endpoints and OPTIONS requests
        String path = request.getRequestURI();
        String method = request.getMethod();
        
        if (path.startsWith("/api/auth") || path.startsWith("/h2-console") || "OPTIONS".equals(method)) {
            filterChain.doFilter(request, response);
            return;
        }

        // Get user ID from header
        String userIdHeader = request.getHeader("X-User-Id");
        
        if (userIdHeader != null && !userIdHeader.isEmpty()) {
            try {
                Long userId = Long.parseLong(userIdHeader);
                User user = userRepository.findById(userId).orElse(null);
                
                if (user != null) {
                    // Create authentication object
                    String authority = "ROLE_" + user.getRole().name();
                    Authentication authentication = new UsernamePasswordAuthenticationToken(
                            user,
                            null,
                            Collections.singletonList(new SimpleGrantedAuthority(authority))
                    );
                    
                    // Set authentication in security context
                    SecurityContextHolder.getContext().setAuthentication(authentication);
                }
            } catch (NumberFormatException e) {
                // Invalid user ID format, continue without authentication
            }
        }

        filterChain.doFilter(request, response);
    }
}

