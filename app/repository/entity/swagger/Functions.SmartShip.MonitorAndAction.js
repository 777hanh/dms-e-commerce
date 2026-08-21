import Repository from "../../repository";

export default {
    Dashboard: (payload) => Repository.post(`/api/SmartShip/Dashboard`, payload),
    Monitor: (payload) => Repository.post(`/api/SmartShip/Monitor`, payload),
    MonitorByStationID: (payload) => Repository.post(`/api/SmartShip/MonitorByStationID`, payload),
    ChartTotal: (payload) => Repository.post(`/api/SmartShip/ChartTotal`, payload),
    ChartDataShips: (payload) => Repository.post(`/api/SmartShip/ChartDataShips`, payload),
    ChartDetails: (payload) => Repository.post(`/api/SmartShip/ChartDetails`, payload),
    GetDataShips: (payload) => Repository.post(`/api/SmartShip/GetDataShips`, payload),
    Report: (payload) => Repository.post(`/api/SmartShip/Report`, payload),
    SetChangeMode: (payload) => Repository.post(`/api/SmartShip/SetChangeMode`, payload),
    SetActionByStationID: (payload) => Repository.post(`/api/SmartShip/SetActionByStationID`, payload),
};
