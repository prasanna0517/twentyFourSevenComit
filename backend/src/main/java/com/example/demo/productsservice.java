package com.example.demo;

import java.util.List;

public interface productsservice {
	products create (products products);
	List<products>  getall();
	products update (products products);
	String delete (int id);
	

}
