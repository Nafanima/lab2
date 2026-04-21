<template>
  <div :class="$style.root">
    <div v-if="form.id" :class="$style.item">
      <div :class="$style.label"><label>ID</label></div>
      <input :value="form.id" disabled :class="$style.input">
    </div>
    <div :class="$style.item">
      <div :class="$style.label"><label>Название</label></div>
      <input v-model="form.name" :class="$style.input" placeholder="Название магазина">
    </div>
    <div :class="$style.item">
      <div :class="$style.label"><label>Адрес</label></div>
      <input v-model="form.address" :class="$style.input" placeholder="Адрес">
    </div>
    <div :class="$style.item">
      <Btn @click="onClick" :disabled="!isValidForm" theme="info">Сохранить</Btn>
    </div>
  </div>
</template>
<script>
import { computed, reactive, onBeforeMount, watchEffect } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { selectItemById, fetchItems } from '@/store/stores/selectors';
import Btn from '@/components/Btn/Btn.vue';

export default {
  props: { id: { type: String, default: '' } },
  components: { Btn },
  setup(props, context) {
    const store = useStore();
    const router = useRouter();
    const form = reactive({ id: '', name: '', address: '' });

    onBeforeMount(() => fetchItems(store));
    watchEffect(() => {
      const item = selectItemById(store, props.id);
      Object.keys(item).forEach(key => form[key] = item[key]);
    });

    return {
      form,
      isValidForm: computed(() => !!(form.name && form.address)),
      onClick: () => {
        context.emit('submit', form);
        router.push({ name: 'Stores' })
      },
    }
  }
}
</script>
<style module lang="scss">
.root { padding-top: 30px; max-width: 900px;
  .item { display: flex; align-items: center; margin-top: 15px; }
  .label { flex: 0 0 150px; }
  .input { width: 100%; padding: 0.375rem 0.75rem; border: 1px solid #ced4da; border-radius: 0.25rem; }
}
</style>