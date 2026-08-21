import Repository from "../../repository";

export default {
  Get: (payload) => Repository.post('/api/MaintenanceAskings/Get', payload),
  GetById: (payload) => Repository.post('/api/MaintenanceAskings/GetById', payload),
  Add: (payload) => Repository.post('/api/MaintenanceAskings/Add', payload),
  Accept: (payload) => Repository.post('/api/MaintenanceAskings/Accept', payload),
  Reject: (payload) => Repository.post('/api/MaintenanceAskings/Reject', payload),
}
