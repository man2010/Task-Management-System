package com.taskservice.tasks.controller.auth;

import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.taskservice.tasks.dto.AuthenticationRequest;
import com.taskservice.tasks.dto.AuthenticationResponse;
import com.taskservice.tasks.dto.SignupRequest;
import com.taskservice.tasks.dto.UserDto;
import com.taskservice.tasks.entities.User;
import com.taskservice.tasks.repositories.UserRepository;
import com.taskservice.tasks.services.auth.AuthService;
import com.taskservice.tasks.services.jwt.UserService;
import com.taskservice.tasks.utils.JwtUtil;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
	
	private final AuthService authService;
	
	private final UserRepository userRepository;
	
	private final JwtUtil jwtUtil;
	
	private final UserService userService;
	
	private final AuthenticationManager authenticationManager;
	
	public AuthController(AuthService authService, UserRepository userRepository, JwtUtil jwtUtil, UserService userService, AuthenticationManager authenticationManager) {
		this.authService = authService;
		this.userRepository = userRepository;
		this.jwtUtil = jwtUtil;
		this.userService = userService;
		this.authenticationManager = authenticationManager;
	}
	
	
	@PostMapping("/signup")
	public ResponseEntity<?> signupUser(@RequestBody SignupRequest signupRequest) {
		
		if(authService.hasUserWithEmail(signupRequest.getEmail()))
			return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE).body("User already exist with this email");
		UserDto createdUserDto = authService.signupUser(signupRequest);
		
		if(createdUserDto == null)
			return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("User not Created");
		return ResponseEntity.status(HttpStatus.CREATED).body(createdUserDto);
	}
	
	@PostMapping("/login")
	public AuthenticationResponse login(@RequestBody AuthenticationRequest authenticationRequest) {
		try {
			authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(authenticationRequest.getEmail(), authenticationRequest.getPassword()));
		}catch (BadCredentialsException e){
			throw new BadCredentialsException("Incorrect Username or Password");		
		}
		
		final UserDetails userDetails = userService.userDetailsService().loadUserByUsername(authenticationRequest.getEmail());
		Optional<User> optionalUser = userRepository.findFirstByEmail(authenticationRequest.getEmail());
	    final String jwtToken = jwtUtil.generateToken(userDetails);
	    AuthenticationResponse authenticationResponse = new AuthenticationResponse();
	    if(optionalUser.isPresent()) {
	    	authenticationResponse.setJwt(jwtToken);
		    authenticationResponse.setUserId(optionalUser.get().getId());
		    authenticationResponse.setUserRole(optionalUser.get().getUserRole());
	    }
	    
	    return authenticationResponse;
	}

}
