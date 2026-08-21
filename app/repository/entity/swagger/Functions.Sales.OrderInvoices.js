import Repository from "../../repository";

export default {
  Get: (payload) => Repository.post('/api/OrderInvoices/Get', payload),
  GetByID: (payload) => Repository.post('/api/OrderInvoices/GetById', payload),
  Add: (payload) => Repository.post('/api/OrderInvoices/Add', payload),
  Edit: (payload) => Repository.post('/api/OrderInvoices/Edit', payload),
  ChangeStatus: (payload) => Repository.post('/api/OrderInvoices/ChangeStatus', payload),
  Delete: (payload) => Repository.post('/api/OrderInvoices/Delete', payload),
}