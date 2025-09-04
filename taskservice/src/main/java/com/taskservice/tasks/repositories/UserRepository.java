package com.taskservice.tasks.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.taskservice.tasks.entities.User;
import com.taskservice.tasks.enums.UserRole;

@Repository
public interface UserRepository extends JpaRepository<User, Long>{
	
	Optional<User> findFirstByEmail(String username);
	
	Optional<User> findByUserRole(UserRole userRole);

}
