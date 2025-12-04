package com.example.todo.todo;

import com.example.todo.security.JwtService;
import com.example.todo.user.Role;
import com.example.todo.user.User;
import com.example.todo.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TodoService {

    private final TodoRepository todoRepository;

    private final JwtService jwtService;

    private final UserRepository userRepository;

    public Todo createNew(Todo todo, String token){
        User user = userRepository.findByUsername(jwtService.extractUsername(token)).orElseThrow(
                () -> new UsernameNotFoundException("Username not found")
        );
        todo.setUser(
                User.builder()
                .id(user.getId())
                .role(Role.USER)
                .build()
        );
        return todoRepository.save(todo);
    }

    public List<Todo> getAllByUser(String token){
        User user = userRepository.findByUsername(jwtService.extractUsername(token)).orElseThrow(
                () -> new UsernameNotFoundException("Username not found")
        );
        return todoRepository.findAllByUserId(user.getId());
    }

    public void delete(Integer id){
        todoRepository.deleteById(id);
    }

    public void deleteByUser(String token){
        User user = userRepository.findByUsername(jwtService.extractUsername(token)).orElseThrow(
                () -> new UsernameNotFoundException("Username not found")
        );
        todoRepository.deleteByUserId(user.getId());
    }
}
