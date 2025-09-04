package com.taskservice.tasks.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.taskservice.tasks.entities.Task;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long>{
	
	List<Task> findAllByTitleContaining(String title);
	
	List<Task> findAllByUserId(Long id);

}
