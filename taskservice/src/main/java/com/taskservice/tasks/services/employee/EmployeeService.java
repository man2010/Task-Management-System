package com.taskservice.tasks.services.employee;

import java.util.List;

import com.taskservice.tasks.dto.CommentDto;
import com.taskservice.tasks.dto.TaskDto;

public interface EmployeeService {

	List<TaskDto> getTasksByUserId();
	
	TaskDto updateTask(Long id, String status);
	
	TaskDto getTaskById(Long id);
	
	TaskDto updateTask(Long id, TaskDto taskDto);
	
    CommentDto createdComment(Long taskId, String content);
	
	List<CommentDto> getCommentsByTaskId(Long taskId);
}
