<template>
  <div id="nav">
    <RouterLink :to="{ name: 'candyTypes' }">Виды конфет</RouterLink>
    <RouterLink :to="{ name: 'Stores' }">Торговые точки</RouterLink>
  </div>
  <router-view/>
</template>
<style lang="scss">
body { margin: 0; }
#app { font-family: Avenir, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
#nav { padding: 15px; background: #f4b000; } /* Сделал желтым, как в твоей лабе */
#nav a { font-weight: bold; color: #111; text-decoration: none; padding: 5px 10px; border-radius: 5px; }
#nav a:not(:last-child) { margin-right: 8px; }
#nav a.router-link-exact-active { background: #000; color: #fff; }
</style>