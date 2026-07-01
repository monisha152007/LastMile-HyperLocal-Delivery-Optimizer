
package com.example.demo.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.demo.entity.MerchantStore;

@Repository
public interface MerchantStoreRepository extends JpaRepository<MerchantStore, Long> {

    List<MerchantStore> findByOwnerId(Long ownerId);

}