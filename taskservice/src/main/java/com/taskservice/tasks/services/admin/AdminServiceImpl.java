package com.taskservice.tasks.services.admin;

import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.taskservice.tasks.dto.CommentDto;
import com.taskservice.tasks.dto.TaskDto;
import com.taskservice.tasks.dto.UserDto;
import com.taskservice.tasks.entities.Comment;
import com.taskservice.tasks.entities.Task;
import com.taskservice.tasks.entities.User;
import com.taskservice.tasks.enums.TaskStatus;
import com.taskservice.tasks.enums.UserRole;
import com.taskservice.tasks.repositories.CommentRepository;
import com.taskservice.tasks.repositories.TaskRepository;
import com.taskservice.tasks.repositories.UserRepository;
import com.taskservice.tasks.utils.JwtUtil;

import jakarta.persistence.EntityNotFoundException;

@Service
public class AdminServiceImpl implements AdminService{
	
	private final UserRepository userRepository;
	private final TaskRepository taskRepository;
	private final JwtUtil jwtUtil;
	private final CommentRepository commentRepository;
	
	public AdminServiceImpl(UserRepository userRepository, JwtUtil jwtUtil, CommentRepository commentRepository,TaskRepository taskRepository) {
		this.userRepository = userRepository;
		this.taskRepository = taskRepository;
		this.jwtUtil = jwtUtil;
		this.commentRepository = commentRepository;
	}
	
	@Override
	public List<UserDto> getUsers(){
		return userRepository.findAll()
				.stream()
				.filter(user -> user.getUserRole() == UserRole.EMPLOYEE)
				.map(User::getUserDto).collect(Collectors.toList());
	}

	@Override
	public TaskDto createTask(TaskDto taskDto) {
		// TODO Auto-generated method stub
		Optional<User> optionalUser = userRepository.findById(taskDto.getEmployeeId());
		
		if(optionalUser.isPresent()) {
			Task task = new Task();
			task.setTitle(taskDto.getTitle());
			task.setDescription(taskDto.getDescription());
			task.setPriority(taskDto.getPriority());
			task.setDueDate(taskDto.getDueDate());
			task.setTaskStatus(TaskStatus.INPROGRESS);
			task.setUser(optionalUser.get());
			return taskRepository.save(task).getTaskDto();	
		}
		
		return null;
	}

	@Override
	public List<TaskDto> getAllTasks() {
		// TODO Auto-generated method stub
		return taskRepository.findAll()
				.stream()
				.sorted(Comparator.comparing(Task::getDueDate).reversed())
				.map(Task::getTaskDto)
				.collect(Collectors.toList());
   }

	@Override
	public void deleteTask(Long id) {
		// TODO Auto-generated method stub
		taskRepository.deleteById(id);
	}

	@Override
	public TaskDto getTaskById(Long id) {
		// TODO Auto-generated method stub
		Optional<Task> optionalTask = taskRepository.findById(id);
		return optionalTask.map(Task::getTaskDto).orElse(null);
	}

	@Override
	public TaskDto updateTask(Long id, TaskDto taskDto) {
		// TODO Auto-generated method stub
		Optional<Task> optionalTask = taskRepository.findById(id);
		Optional<User> optionalUser = userRepository.findById(taskDto.getEmployeeId());
		if(optionalTask.isPresent() && optionalUser.isPresent()) {
			Task existingTask = optionalTask.get();
			existingTask.setTitle(taskDto.getTitle());
			existingTask.setDescription(taskDto.getDescription());
			existingTask.setDueDate(taskDto.getDueDate());
			existingTask.setPriority(taskDto.getPriority());
			existingTask.setTaskStatus(mapStringToTaskStatus(String.valueOf(taskDto.getTaskStatus())));
			existingTask.setUser(optionalUser.get());
			return taskRepository.save(existingTask).getTaskDto();
		}
		return null;
	}
	
	private TaskStatus mapStringToTaskStatus(String status) {
		return switch (status) {
		  case "PENDING" -> TaskStatus.PENDING;
		  case "INPROGRESS" -> TaskStatus.INPROGRESS;
		  case "COMPLETED" -> TaskStatus.COMPLETED;
		  case "DEFERRED" -> TaskStatus.DEFERRED;
		  default -> TaskStatus.CANCELLED;
		};
	}

	@Override
	public List<TaskDto> searchTaskByTitle(String title) {
		
	 return taskRepository.findAllByTitleContaining(title)
			   .stream()
			   .sorted(Comparator.comparing(Task::getDueDate).reversed())
			   .map(Task::getTaskDto)
			   .collect(Collectors.toList());
	}

	@Override
	public CommentDto createdComment(Long taskId, String content) {
		// TODO Auto-generated method stub
		Optional<Task> optionalTask = taskRepository.findById(taskId);
		User user = jwtUtil.getLoggedInUser();
		if((optionalTask.isPresent()) && user != null) {
			Comment comment = new Comment();
			comment.setCreatedAt(new Date());
			comment.setContent(content);
			comment.setTask(optionalTask.get());
			comment.setUser(user);
			return commentRepository.save(comment).getCommentDto();
		}
		throw new EntityNotFoundException("User or Task not found");
	}

	@Override
	public List<CommentDto> getCommentsByTaskId(Long taskId) {
		// TODO Auto-generated method stub
		return commentRepository.findAllByTaskId(taskId).stream().map(Comment::getCommentDto).collect(Collectors.toList());
	}


}
