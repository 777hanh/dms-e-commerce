import Repository from "../../repository";

export default {
    ReportDetected: (payload) => Repository.post(`/api/StationDataGasRestaurent/ReportDetected`, payload),
    ReportEndGas: (payload) => Repository.post(`/api/StationDataGasRestaurent/ReportEndGas`, payload),
    LogDetected: (payload) => Repository.post(`/api/StationDataGasRestaurent/LogDetected`, payload),
    LogDetectedPMGCUS: (payload) => Repository.post(`/api/GasRestaurantReports/LogDetected`, payload),
    LogEndGas: (payload) => Repository.post(`/api/StationDataGasRestaurent/LogEndGas`, payload),
    LogEndGasPMGCUS: (payload) => Repository.post(`/api/GasRestaurantReports/LogEndGas`, payload),
    HistoryGasRestaurent: (payload) => Repository.post(`/api/StationDataGasRestaurent/HistoryGasRestaurent`, payload),
    GasOrderHistory: (payload) => Repository.post(`/api/StationDataGasRestaurent/GasOrderHistory`, payload),
    GasOrderHistoryPMGCUS: (payload) => Repository.post(`/api/StationDataGasRestaurent/GasOrderHistory`, payload),
}
