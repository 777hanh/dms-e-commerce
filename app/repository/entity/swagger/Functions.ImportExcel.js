import Repository from "../../repository";

export default {
    ImportExcel:  (payload, progressPayload) => {
        return Repository.uploadFileProgress(`/api/ImportExcel/ImportExcel`, payload, (progressEvent) => {
            progressPayload(progressEvent);
        });
    },
    Mapping: (payload) => Repository.post(`/api/ImportExcel/Mapping`, payload),
    Trans: (payload) => Repository.post(`/api/ImportExcel/Trans`, payload),
}
