import api from './client';

const unwrap = (r) => r?.data?.data ?? r?.data ?? null;
const unlist = (r) => {
  const d = r?.data;
  if (Array.isArray(d)) return d;
  if (Array.isArray(d?.items)) return d.items;
  if (Array.isArray(d?.data)) return d.data;
  return [];
};

export const listOrders = () =>
  api.get('/orders/me').then(unlist);

export const getOrder = (id) =>
  api.get(`/orders/me/${id}`).then(unwrap);
