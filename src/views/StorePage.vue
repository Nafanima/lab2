<template>
  <Layout title="Торговые точки">
    <StoreList />
  </Layout>
</template>
<script>
import Layout from '@/components/Layout/Layout.vue';
import StoreList from '@/components/StoreList/StoreList.vue';
export default { components: { Layout, StoreList } }
</script>