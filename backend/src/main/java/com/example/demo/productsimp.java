package com.example.demo;

import java.util.List;

import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;


@Service
@AllArgsConstructor
public class productsimp implements productsservice {
    
    private final productrepo repo;

    @Override
    public products create(products product) {
        return repo.save(product);
    }

    @Override
    public List<products> getall() {
        return repo.findAll();
    }

    @Override
    public products update(products product) {
        return repo.save(product); 
    }

    @Override
    public String delete(int id) {
        repo.deleteById(id);
        return "Product deleted successfully";
    }
}