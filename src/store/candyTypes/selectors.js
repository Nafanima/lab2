export const fetchItems = (store, isFiltered = false) => store.dispatch('candyTypes/fetchItems', isFiltered);
export const selectItems = (store) => store.getters['candyTypes/items'];
export const removeItem = (store, id) => store.dispatch('candyTypes/removeItem', id);
export const addItem = (store, payload) => store.dispatch('candyTypes/addItem', payload);
export const updateItem = (store, payload) => store.dispatch('candyTypes/updateItem', payload);
export const selectItemById = (store, id) => store.getters['candyTypes/itemsByKey'][id] || {};