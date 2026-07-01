@Repository
public interface DeliveryTaskRepository extends JpaRepository<DeliveryTask,Long>{
    List<DeliveryTask> findByStatus(TaskStatus status);
}