package com.taskservice.tasks.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.taskservice.tasks.dto.CommentDto;
import com.taskservice.tasks.entities.Comment;

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long>{

	List<Comment> findAllByTaskId(Long taskId);

}
