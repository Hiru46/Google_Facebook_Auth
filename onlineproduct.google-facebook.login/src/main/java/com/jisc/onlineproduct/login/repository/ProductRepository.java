package com.jisc.onlineproduct.login.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.jisc.onlineproduct.login.dao.Product;

@Repository
public interface ProductRepository extends JpaRepository<Product, Integer>{

}
