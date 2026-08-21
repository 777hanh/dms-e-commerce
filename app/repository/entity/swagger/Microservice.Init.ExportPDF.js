import Repository from '../../repository';

export default {
    ExportPDF: (payload) => Repository.post(`/api/ExportPDF/ExportPDF`, payload),
    GetByID: (payload) => Repository.post(`/api/ExportPDF/GetByID`, payload),
};
