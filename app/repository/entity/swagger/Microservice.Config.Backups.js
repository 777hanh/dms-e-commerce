import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Backups/Get`, payload),
    Update: (payload) => Repository.post(`/api/Backups/Update`, payload),
    GetByID: (payload) => Repository.post(`/api/Backups/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/Backups/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Backups/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Backups/Delete`, payload),
    GetDbConfigs: (payload) => Repository.post(`/api/Backups/GetDbConfigs`, payload),
};
