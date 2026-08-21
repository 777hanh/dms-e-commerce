import Repository from "../../repository";

export default {
  Get: (payload) => Repository.post(`/api/Deliverys/Get`, payload),
  GetByID: (payload) => Repository.post(`/api/Deliverys/GetById`, payload),
  Add: (payload) => Repository.post(`/api/Deliverys/Add`, payload),
  Edit: (payload) => Repository.post(`/api/Deliverys/Edit`, payload),
  Delete: (payload) => Repository.post(`/api/Deliverys/Delete`, payload),
  ChangeStatus: (payload) => Repository.post(`/api/Deliverys/ChangeStatus`, payload),
  GetToday: (payload) => Repository.post('/api/DeliverysSummary/GetToday', payload),
  GetDate: (payload) => Repository.post('/api/DeliverysSummary/GetDate', payload),
  GetOrderStatus: (payload) => Repository.post('/api/Deliverys/GetOrderStatus', payload),
  GetOrderDelivery: (payload) => Repository.post('/api/Deliverys/GetOrderDelivery', payload),
};
