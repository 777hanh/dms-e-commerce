import Repository from "../../repository";

export default {
  Get: (payload) => Repository.post(`/api/CustomerDeliverys/Get`, payload),
  GetByID: (payload) => Repository.post(`/api/CustomerDeliverys/GetByID`, payload),
  Add: (payload) => Repository.post(`/api/CustomerDeliverys/Add`, payload),
  Edit: (payload) => Repository.post(`/api/CustomerDeliverys/Edit`, payload),
  Delete: (payload) => Repository.post(`/api/CustomerDeliverys/Delete`, payload),
}
