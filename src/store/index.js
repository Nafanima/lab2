import { createStore } from 'vuex'
import candyTypes from './candyTypes';
import stores from './stores';

export default createStore({
  modules: { candyTypes, stores },
})