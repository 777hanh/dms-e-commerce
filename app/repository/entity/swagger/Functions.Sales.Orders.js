import Repository from "../../repository";

export default {
  Get: (payload) => Repository.post(`/api/Orders/Get`, payload),
  GetByStatus: (payload) => Repository.post(`/api/Orders/GetByStatus`, payload),
  GetByDelivery: (payload) => Repository.post(`/api/Orders/GetByDelivery`, payload),
  GetWaiting: (payload) => Repository.post(`/api/Orders/GetWaiting`, payload),
  GetByID: (payload) => Repository.post(`/api/Orders/GetByID`, payload),
  CheckVoucher: (payload) => Repository.post(`/api/Orders/CheckVoucher`, payload),
  Add: (payload) => Repository.post(`/api/Orders/Add`, payload),
  Edit: (payload) => Repository.post(`/api/Orders/Edit`, payload),
  ChangeStatus: (payload) => Repository.post(`/api/Orders/ChangeStatus`, payload),
  Approval: (payload) => Repository.post(`/api/Orders/Approval`, payload),
  CancelOrder: (payload) => Repository.post(`/api/Orders/CancelOrder`, payload),
  Delete: (payload) => Repository.post(`/api/Orders/Delete`, payload),
}