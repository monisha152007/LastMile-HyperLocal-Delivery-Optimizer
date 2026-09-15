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

    public DeliveryTask createDeliveryRequest(
            DeliveryRequestDto dto) {

        MerchantStore store =
                merchantStoreRepository.findById(dto.getStoreId())
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Store not found"));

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

    public List<MerchantStore> getStoresByOwner(
            String username) {

        SystemUser owner =
                systemUserRepository.findByUsername(username)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "User not found"));

        return merchantStoreRepository.findByOwnerId(
                owner.getId());
    }

    public List<DeliveryTask> getTasksByStore(
            Long storeId) {

        return deliveryTaskRepository.findByMerchantId(
                storeId);
    }

    public List<DeliveryTask> getTasksByOwner(
            String username) {

        SystemUser owner =
                systemUserRepository.findByUsername(username)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "User not found"));

        return deliveryTaskRepository.findByMerchantOwnerId(
                owner.getId());
    }

    public DeliveryTask updateTask(
            Long taskId,
            DeliveryRequestDto dto,
            String username) {

        SystemUser owner =
                systemUserRepository.findByUsername(username)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "User not found"));

        DeliveryTask task =
                deliveryTaskRepository.findById(taskId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Parcel not found"));

        validateOwnership(task, owner);

        if (task.getStatus() == TaskStatus.COMPLETED ||
                task.getStatus() == TaskStatus.CANCELLED) {

            throw new IllegalStateException(
                    "Completed or cancelled parcels cannot be edited");
        }

        if (dto.getParcelName() == null ||
                dto.getParcelName().isBlank()) {

            throw new IllegalArgumentException(
                    "Parcel name is required");
        }

        if (dto.getPickupLocation() == null ||
                dto.getPickupLocation().isBlank()) {

            throw new IllegalArgumentException(
                    "Pickup location is required");
        }

        if (dto.getDeliveryLocation() == null ||
                dto.getDeliveryLocation().isBlank()) {

            throw new IllegalArgumentException(
                    "Destination address is required");
        }

        if (dto.getPackageWeightKg() == null ||
                dto.getPackageWeightKg() <= 0) {

            throw new IllegalArgumentException(
                    "Package weight must be greater than 0");
        }

        task.setParcelName(
                dto.getParcelName().trim());

        task.setPickupLocation(
                dto.getPickupLocation().trim());

        task.setDeliveryLocation(
                dto.getDeliveryLocation().trim());

        task.setPackageWeightKg(
                dto.getPackageWeightKg());

        return deliveryTaskRepository.save(task);
    }

    public void deleteTask(
            Long taskId,
            String username) {

        SystemUser owner =
                systemUserRepository.findByUsername(username)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "User not found"));

        DeliveryTask task =
                deliveryTaskRepository.findById(taskId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Parcel not found"));

        validateOwnership(task, owner);

        if (task.getStatus() == TaskStatus.COMPLETED ||
                task.getStatus() == TaskStatus.CANCELLED) {

            throw new IllegalStateException(
                    "Completed or cancelled parcels cannot be deleted");
        }

        deliveryTaskRepository.delete(task);
    }

    private void validateOwnership(
            DeliveryTask task,
            SystemUser owner) {

        if (task.getMerchant() == null ||
                task.getMerchant().getOwner() == null ||
                !task.getMerchant()
                        .getOwner()
                        .getId()
                        .equals(owner.getId())) {

            throw new ResourceNotFoundException(
                    "Parcel not found");
        }
    }
}