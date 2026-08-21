import Repository from '../../repository';

export default {
	Get: (payload) => Repository.post(`/api/BankStatements/Get`, payload),
	GetWithDetails: (payload) => Repository.post(`/api/BankStatements/GetWithDetails`, payload),
	GetByID: (payload) => Repository.post(`/api/BankStatements/GetByID`, payload),
	Add: (payload) => Repository.post(`/api/BankStatements/Add`, payload),
	Confirm: (payload) => Repository.post(`/api/BankStatements/Confirm`, payload),
};
