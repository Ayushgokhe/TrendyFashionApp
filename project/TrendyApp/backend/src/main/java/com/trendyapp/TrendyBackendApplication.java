package com.trendyapp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.CommandLineRunner;
import org.springframework.beans.factory.annotation.Autowired;
import com.trendyapp.repository.UserRepository;
import com.trendyapp.model.User;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.boot.CommandLineRunner;
import org.springframework.beans.factory.annotation.Autowired;
import com.trendyapp.repository.UserRepository;
import com.trendyapp.model.User;

@SpringBootApplication
public class TrendyBackendApplication implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public static void main(String[] args) {
        SpringApplication.run(TrendyBackendApplication.class, args);
    }

    @Override
    public void run(String... args) throws Exception {
        for (User user : userRepository.findAll()) {
            String pw = user.getPassword();
            if (pw != null && !pw.startsWith("$2a$") && !pw.startsWith("$2b$") && !pw.startsWith("$2y$")) {
                // Re-hash the password and update the user
                String hashed = passwordEncoder.encode(pw);
                user.setPassword(hashed);
                userRepository.save(user);
                System.err.println("INFO: Re-hashed password for user " + user.getEmail());
            }
        }
    }
}