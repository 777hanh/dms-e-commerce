import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/GasRestaurant/Get`, payload),
    GetListSelect_ByCusID: (payload) => Repository.post(`/api/GasRestaurant/GetListSelect_ByCusID`, payload),
}