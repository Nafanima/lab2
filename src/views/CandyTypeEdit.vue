<template>
  <Layout :title="id ? 'Редактирование конфет' : 'Новый вид конфет'">
    <CandyTypeForm :id="id" @submit="onSubmit" />
  </Layout>
</template>
<script>
import { useStore } from 'vuex';
import { updateItem, addItem } from '@/store/candyTypes/selectors';
import Layout from '@/components/Layout/Layout.vue';
import CandyTypeForm from '@/components/CandyTypeForm/CandyTypeForm.vue';
export default {
  props: { id: String },
  components: { Layout, CandyTypeForm },
  setup() {
    const store = useStore();
    return {
      onSubmit: (payload) => payload.id ? updateItem(store, payload) : addItem(store, payload),
    };
  }
}
</script>