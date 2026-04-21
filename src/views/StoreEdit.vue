<template>
  <Layout :title="id ? 'Редактирование точки' : 'Создание точки'">
    <StoreForm :id="id" @submit="onSubmit" />
  </Layout>
</template>
<script>
import { useStore } from 'vuex';
import { updateItem, addItem } from '@/store/stores/selectors';
import Layout from '@/components/Layout/Layout.vue';
import StoreForm from '@/components/StoreForm/StoreForm.vue';
export default {
  props: { id: String },
  components: { Layout, StoreForm },
  setup() {
    const store = useStore();
    return {
      onSubmit: (payload) => payload.id ? updateItem(store, payload) : addItem(store, payload),
    };
  }
}
</script>