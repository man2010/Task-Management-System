package com.taskservice.tasks.controller.employee;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.taskservice.tasks.dto.CommentDto;
import com.taskservice.tasks.dto.CommentRequest;
import com.taskservice.tasks.dto.TaskDto;
import com.taskservice.tasks.services.employee.EmployeeService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/employee")
@RequiredArgsConstructor
@CrossOrigin("*")
public class EmployeeController {

	private final EmployeeService employeeService;
	
	public EmployeeController(EmployeeService employeeService) {
		this.employeeService = employeeService;
	}
	
	@GetMapping("/tasks")
	public ResponseEntity<List<TaskDto>> getTasksByUserId(){
		return ResponseEntity.ok(employeeService.getTasksByUserId());
	}
	
	
	@GetMapping("/task/{id}/{status}")
	public ResponseEntity<TaskDto> updateTask(@PathVariable Long id, @PathVariable String status) {
		TaskDto updatedTask = employeeService.updateTask(id, status);
		if(updatedTask == null) return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
		return ResponseEntity.ok(updatedTask);
	}
	
	@PutMapping("/task/{id}")
	public ResponseEntity<?> updateTask(@PathVariable Long id, @RequestBody TaskDto taskDto) {
		TaskDto updatedTask = employeeService.updateTask(id, taskDto);
		if(updatedTask == null) return ResponseEntity.notFound().build();
		return ResponseEntity.ok(updatedTask);
	}
	
	
	@GetMapping("/task/{id}")
	public ResponseEntity<TaskDto> getTaskById(@PathVariable Long id){
		return ResponseEntity.ok(employeeService.getTaskById(id));
	}
	
	
	@PostMapping("/task/comment/{taskId}")
	public ResponseEntity<CommentDto> createComment(@PathVariable Long taskId, @RequestBody CommentRequest request) {
	  CommentDto createdCommentDto = employeeService.createdComment(taskId, request.getContent());
	  if (createdCommentDto == null) return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
	  return ResponseEntity.status(HttpStatus.CREATED).body(createdCommentDto);
	}
	
	
	@GetMapping("/comments/{taskId}")
	public ResponseEntity<List<CommentDto>> getCommentsByTaskId(@PathVariable Long taskId){
		return ResponseEntity.ok(employeeService.getCommentsByTaskId(taskId));
	}
}
