<template>
  <Layout title="Виды конфет">
    <CandyTypeList />
  </Layout>
</template>
<script>
import Layout from '@/components/Layout/Layout.vue';
import CandyTypeList from '@/components/CandyTypeList/CandyTypeList.vue';
export default { components: { Layout, CandyTypeList } }
</script>