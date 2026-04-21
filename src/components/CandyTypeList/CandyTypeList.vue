<template>
  <div :class="$style.root">

    <!-- ИНТЕРФЕЙС ФИЛЬТРА -->
    <div :class="$style.filterBox">
      <h4>Фильтр</h4>
      <div :class="$style.filterControls">
        <input v-model="filter.brand" placeholder="Бренд (например: РотФронт)" :class="$style.input">
        <Btn @click="applyFilter" theme="info">Применить фильтр</Btn>
        <Btn @click="resetFilter" theme="danger">Сбросить</Btn>
      </div>
    </div>

    <Table
        :headers="[
          {value: 'id', text: 'ID'},
          {value: 'name', text: 'Название'},
          {value: 'brand', text: 'Бренд'},
          {value: 'unit', text: 'Ед.'},
          {value: 'shelf_life_days', text: 'Срок годн.'},
          {value: 'control', text: 'Действие'},
        ]"
        :items="items"
    >
      <template v-slot:control="{ item }">
        <Btn @click="onClickEdit(item.id)" theme="info">Изменить</Btn>
        <Btn @click="onClickRemove(item.id)" theme="danger">Удалить</Btn>
      </template>
    </Table>
    <RouterLink :to="{ name: 'CandyTypeEdit' }">
      <Btn :class="$style.create" theme="info">Создать</Btn>
    </RouterLink>
  </div>
</template>
<script>
import { useStore } from 'vuex';
import { computed, onMounted, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { selectItems, removeItem, fetchItems } from '@/store/candyTypes/selectors'
import Table from '@/components/Table/Table.vue';
import Btn from '@/components/Btn/Btn.vue';

export default {
  components: { Btn, Table },
  setup() {
    const store = useStore();
    const router = useRouter();


    const filter = reactive({ brand: '' });

    onMounted(() => fetchItems(store));

    return {
      filter,
      items: computed(() => selectItems(store)),
      applyFilter: () => {
        if(filter.brand) fetchItems(store, true);
      },
      resetFilter: () => {
        filter.brand = '';
        fetchItems(store, false);
      },
      onClickRemove: id => { if (confirm('Удалить?')) removeItem(store, id) },
      onClickEdit: id => router.push({ name: 'CandyTypeEdit', params: { id } })
    }
  },
}
</script>
<style module lang="scss">
.root {
  .create { margin-top: 16px; }
  .filterBox {
    background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px; border: 1px solid #ddd;
    h4 { margin-top: 0; margin-bottom: 10px; }
  }
  .filterControls { display: flex; gap: 10px; align-items: center; }
  .input { padding: 0.375rem 0.75rem; border: 1px solid #ced4da; border-radius: 0.25rem; width: 250px;}
}
</style>