package com.example.demo.service;

import com.example.demo.dto.DeliveryRequestDto;
import com.example.demo.entity.DeliveryTask;
import com.example.demo.entity.MerchantStore;
import com.example.demo.entity.SystemUser;
import com.example.demo.entity.TaskStatus;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.DeliveryTaskRepository;
import com.example.demo.repository.MerchantStoreRepository;
import com.example.demo.repository.SystemUserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class MerchantStoreService {

    private final MerchantStoreRepository merchantStoreRepository;
    private final DeliveryTaskRepository deliveryTaskRepository;
    private final SystemUserRepository systemUserRepository;

    public MerchantStoreService(
            MerchantStoreRepository merchantStoreRepository,
            DeliveryTaskRepository deliveryTaskRepository,
            SystemUserRepository systemUserRepository) {

        this.merchantStoreRepository = merchantStoreRepository;
        this.deliveryTaskRepository = deliveryTaskRepository;
        this.systemUserRepository = systemUserRepository;
    }

    public DeliveryTask createDeliveryRequest(DeliveryRequestDto dto) {

        MerchantStore store = merchantStoreRepository.findById(dto.getStoreId())
                .orElseThrow(() -> new ResourceNotFoundException("Store not found"));

        DeliveryTask task = new DeliveryTask();

        task.setParcelName(dto.getParcelName());
        task.setPickupLocation(dto.getPickupLocation());
        task.setDeliveryLocation(dto.getDeliveryLocation());
        task.setPackageWeightKg(dto.getPackageWeightKg());
        task.setMerchant(store);
        task.setStatus(TaskStatus.OPEN);
        task.setPriority(1);

        return deliveryTaskRepository.save(task);
    }

    public List<MerchantStore> getStoresByOwner(String username) {

        SystemUser owner = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return merchantStoreRepository.findByOwnerId(owner.getId());
    }

    public List<DeliveryTask> getTasksByStore(Long storeId) {
        return deliveryTaskRepository.findByMerchantId(storeId);
    }

    public List<DeliveryTask> getTasksByOwner(String username) {

        SystemUser owner = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return deliveryTaskRepository.findByMerchantOwnerId(owner.getId());
    }

    public void deleteTask(Long taskId, String username) {

        SystemUser owner = systemUserRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        DeliveryTask task = deliveryTaskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Parcel not found"));

        if (task.getMerchant() == null ||
                task.getMerchant().getOwner() == null ||
                !task.getMerchant().getOwner().getId().equals(owner.getId())) {

            throw new ResourceNotFoundException("Parcel not found");
        }

        deliveryTaskRepository.delete(task);
    }
}