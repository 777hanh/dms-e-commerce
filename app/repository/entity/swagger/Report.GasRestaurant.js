import Repository from "../../repository";

export default {
    ReportDetected: (payload) => Repository.post(`/api/GasRestaurantReports/ReportDetected`, payload),
    ReportEndGas: (payload) => Repository.post(`/api/GasRestaurantReports/ReportEndGas`, payload),
    LogDetected: (payload) => Repository.post(`/api/GasRestaurantReports/LogDetected`, payload),
    LogEndGas: (payload) => Repository.post(`/api/GasRestaurantReports/LogEndGas`, payload),
    ReportForSale: (payload) => Repository.post(`/api/GasRestaurantReports/ReportForSale`, payload),
}
