package com.example.todo.auth;



import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/todo/auth")
@RequiredArgsConstructor
public class AuthenticationController {

    private final AuthenticationService authenticationService;

    @PostMapping("/register")
    public ResponseEntity<AuthenticationResponse> register(@RequestBody RegisterRequest request, HttpServletResponse response){
        AuthenticationResponse authenticationResponse = authenticationService.register(request);
        if (authenticationResponse == null)
            return ResponseEntity.badRequest().build();
        return ResponseEntity
                .ok()
                .header(
                        HttpHeaders.SET_COOKIE,
                        "token=" + authenticationResponse.getToken() + ";HttpOnly;Secure;path=/"
                )
                .build();
    }

    @PostMapping("/authenticate")
    public ResponseEntity<AuthenticationResponse> authenticate(@RequestBody AuthenticationRequest request){
        return ResponseEntity
                .ok()
                .header(
                        HttpHeaders.SET_COOKIE,
                        "token=" + authenticationService.authenticate(request).getToken() + ";HttpOnly;Secure;path=/"
                )
                .build();
    }

    @GetMapping("/logout")
    public ResponseEntity<String> clearCookies(HttpServletResponse response) {

        Cookie removedCookie = new Cookie("token", "");
        removedCookie.setMaxAge(0);
        removedCookie.setPath("/");
        removedCookie.setHttpOnly(true);

        response.addCookie(removedCookie);

        return ResponseEntity.ok("Cookies cleared.");
    }

}
