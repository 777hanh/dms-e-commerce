import Repository from "../../repository";

export default {
  GetToday: (payload) => Repository.post('/api/OrderSumary/GetToday', payload),
  GetDate: (payload) => Repository.post('/api/OrderSumary/GetDate', payload),
  GetByReason: (payload) => Repository.post('/api/OrderSumary/GetByReason', payload),
  Get_Fastidious_Customer: (payload) => Repository.post('/api/OrderSumary/Get_Fastidious_Customer', payload),
  GetTodayReturn: (payload) => Repository.post('/api/OrderSumary/GetTodayReturn', payload),
  GetReasonReturn: (payload) => Repository.post('/api/OrderSumary/GetReasonReturn', payload),
  GetReasonCustomer: (payload) => Repository.post('/api/OrderSumary/GetReasonCustomer', payload),
}