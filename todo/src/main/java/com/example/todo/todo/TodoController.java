package com.example.todo.todo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/todo")
public class TodoController {

    @Autowired
    private TodoService todoService;


    @PostMapping("/new")
    public ResponseEntity<Todo> createNew(@RequestBody Todo todo, @CookieValue(name = "token") String token){
        return ResponseEntity.ok(todoService.createNew(todo, token));
    }

    @GetMapping("/get")
    public ResponseEntity<List<Todo>> getAllByUser(@CookieValue(name = "token") String token){
        return ResponseEntity.ok(todoService.getAllByUser(token));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> delete(@PathVariable Integer id){
        todoService.delete(id);
        return ResponseEntity.ok("Deleted");
    }

    @DeleteMapping("/deleteall")
    public ResponseEntity<String> deleteAllByUser(@CookieValue(name = "token") String token){
        todoService.deleteByUser(token);
        return ResponseEntity.ok("deleted");
    }
}
