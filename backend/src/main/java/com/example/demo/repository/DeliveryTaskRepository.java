package com.example.demo.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.demo.entity.DeliveryTask;
import com.example.demo.entity.TaskStatus;

@Repository
public interface DeliveryTaskRepository extends JpaRepository<DeliveryTask, Long> {

    List<DeliveryTask> findByStatus(TaskStatus status);

    List<DeliveryTask> findByCourierIdAndStatusIn(
            Long courierId,
            List<TaskStatus> statuses);

    List<DeliveryTask> findByCourierId(Long courierId);

    List<DeliveryTask> findByMerchantId(Long merchantId);

    List<DeliveryTask> findByMerchantOwnerId(Long ownerId);

}