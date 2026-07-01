package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.entity.MerchantStore;
import com.example.demo.entity.SystemUser;
import com.example.demo.repository.MerchantStoreRepository;
import com.example.demo.repository.SystemUserRepository;

@Service
public class MerchantStoreService {

    @Autowired
    private MerchantStoreRepository merchantStoreRepository;

    @Autowired
    private SystemUserRepository systemUserRepository;

    public MerchantStoreService() {
    }

    public MerchantStore createStore(MerchantStore store, Long ownerId) {

        SystemUser owner = systemUserRepository.findById(ownerId)
                .orElseThrow(() -> new RuntimeException("Merchant not found"));

        store.setOwner(owner);

        return merchantStoreRepository.save(store);
    }

    public MerchantStore updateStore(Long storeId, MerchantStore updatedStore) {

        MerchantStore store = merchantStoreRepository.findById(storeId)
                .orElseThrow(() -> new RuntimeException("Store not found"));

        store.setStoreName(updatedStore.getStoreName());
        store.setAddress(updatedStore.getAddress());
        store.setLatitude(updatedStore.getLatitude());
        store.setLongitude(updatedStore.getLongitude());

        return merchantStoreRepository.save(store);
    }

    public void deleteStore(Long storeId) {

        MerchantStore store = merchantStoreRepository.findById(storeId)
                .orElseThrow(() -> new RuntimeException("Store not found"));

        merchantStoreRepository.delete(store);
    }

    public MerchantStore getStoreById(Long storeId) {

        return merchantStoreRepository.findById(storeId)
                .orElseThrow(() -> new RuntimeException("Store not found"));
    }

    public List<MerchantStore> getAllStores() {
        return merchantStoreRepository.findAll();
    }

    public List<MerchantStore> getStoresByOwner(Long ownerId) {
        return merchantStoreRepository.findByOwnerId(ownerId);
    }
}