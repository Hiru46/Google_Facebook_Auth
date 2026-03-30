package com.jisc.onlineproduct.login.service;

import java.util.List;

import javax.transaction.Transactional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.jisc.onlineproduct.login.dao.Product;
import com.jisc.onlineproduct.login.repository.ProductRepository;

@Service
@Transactional
public class ProductServiceImpl implements ProductService{

	@Autowired
	private ProductRepository productRepo;
	
	@Override
	public List<Product> viewProduct() {
		return productRepo.findAll();
	}

}
