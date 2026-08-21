import Repository from "../../repository";

export default {
  Dashboard: (payload) => Repository.post(`/api/SmartGas/Dashboard`, payload),
  Monitor: (payload) => Repository.post(`/api/SmartGas/Monitor`, payload),
  MonitorByStationID: (payload) => Repository.post(`/api/SmartGas/MonitorByStationID`, payload),
  SetRestart: (payload) => Repository.post(`/api/SmartGas/SetRestart`, payload),
  SetRefresh: (payload) => Repository.post(`/api/SmartGas/SetRefresh`, payload),
  SetLock: (payload) => Repository.post(`/api/SmartGas/SetLock`, payload),
  SetGasUse: (payload) => Repository.post(`/api/SmartGas/SetGasUse`, payload),
}


