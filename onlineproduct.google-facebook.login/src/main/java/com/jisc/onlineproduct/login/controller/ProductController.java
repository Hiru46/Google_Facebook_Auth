package com.jisc.onlineproduct.login.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jisc.onlineproduct.login.dao.Product;
import com.jisc.onlineproduct.login.service.ProductService;

@RestController
@RequestMapping("/online")
public class ProductController {
	@Autowired
	private ProductService productService;
	
	@GetMapping("/view-products")
    @PreAuthorize("hasRole('USER')")
	public List<Product> viewProduct(){
		List<Product> products = productService.viewProduct();
		return products;
	}
}
