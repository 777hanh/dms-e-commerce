import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/HighTideWarnings/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/HighTideWarnings/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/HighTideWarnings/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/HighTideWarnings/Add`, payload),
    Edit: (payload) => Repository.post(`/api/HighTideWarnings/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/HighTideWarnings/Delete`, payload),
}
