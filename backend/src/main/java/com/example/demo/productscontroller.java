package com.example.demo;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class productscontroller {

    private final productsservice service;

    
    @PostMapping
    public products createProduct(@RequestBody products product) {
        return service.create(product);
    }

    
    @GetMapping
    public List<products> getAllProducts() {
        return service.getall();
    }

    
    @PutMapping
    public products updateProduct(@RequestBody products product) {
        return service.update(product);
    }

    
    @DeleteMapping("/{id}")
    public String deleteProduct(@PathVariable int id) {
        return service.delete(id);
    }
}