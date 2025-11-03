package com.example.TypeScriptTest;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api")
public class Controller {

    @GetMapping("/get")
    public Mono<Integer> get(){
        return Mono.just(10);
    }


}
