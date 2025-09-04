package com.taskservice.tasks.services.admin;

import java.util.List;

import com.taskservice.tasks.dto.CommentDto;
import com.taskservice.tasks.dto.TaskDto;
import com.taskservice.tasks.dto.UserDto;

public interface AdminService {

	List<UserDto> getUsers();
	
	TaskDto createTask(TaskDto taskDto);
	
	List<TaskDto> getAllTasks();
	
	void deleteTask(Long id);
	
	TaskDto getTaskById(Long id);
	
	TaskDto updateTask(Long id, TaskDto taskDto);
	
	List<TaskDto> searchTaskByTitle(String title);
	
	CommentDto createdComment(Long taskId, String content);
	
	List<CommentDto> getCommentsByTaskId(Long taskId);
}
