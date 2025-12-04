package com.example.todo.todo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TodoRepository extends JpaRepository<Todo, Integer> {

    List<Todo> findAllByUserId(Integer id);

    @Query(value = "call delete_all_todos_by_user_id(:in_userid);", nativeQuery = true)
    String deleteByUserId(@Param("in_userid") Integer id);
}
