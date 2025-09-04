package com.taskservice.tasks.services.auth;



import com.taskservice.tasks.dto.SignupRequest;
import com.taskservice.tasks.dto.UserDto;


public interface AuthService {
	
	UserDto signupUser(SignupRequest signupRequest);
	
	boolean hasUserWithEmail(String email);

}

