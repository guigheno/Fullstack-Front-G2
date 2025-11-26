import api from "./client";

const unwrap = (r) => r?.data?.data ?? r?.data;

export const listSuppliers = (params) => 
  api.get('/api/suppliers', { params }).then(unwrap);

export const getSupplier = (id) => 
  api.get(`/api/suppliers/${id}`).then(unwrap);

export const createSupplier = (payload) => 
  api.post('/api/suppliers', payload).then(unwrap);

export const updateSupplier = (id, payload) => 
  api.put(`/api/suppliers/${id}`, payload).then(unwrap);

export const deleteSupplier = (id) => 
  api.delete(`/api/suppliers/${id}`).then(unwrap);