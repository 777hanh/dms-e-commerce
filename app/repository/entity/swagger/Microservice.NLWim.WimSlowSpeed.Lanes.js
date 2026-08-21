import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/LanesWIM/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/LanesWIM/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/LanesWIM/GetById`, payload),
    Add: (payload) => Repository.post(`/api/LanesWIM/Add`, payload),
    Edit: (payload) => Repository.post(`/api/LanesWIM/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/LanesWIM/Delete`, payload)
}