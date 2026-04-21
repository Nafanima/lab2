export const fetchItems = (store) => store.dispatch('stores/fetchItems');
export const selectItems = (store) => store.getters['stores/items'];
export const removeItem = (store, id) => store.dispatch('stores/removeItem', id);
export const addItem = (store, { name, address }) => store.dispatch('stores/addItem', { name, address });
export const updateItem = (store, { id, name, address }) => store.dispatch('stores/updateItem', { id, name, address });
export const selectItemById = (store, id) => store.getters['stores/itemsByKey'][id] || {};