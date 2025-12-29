<template>
  <div class="page">
    <h1>Votantes Nacionales {{ year }}</h1>
    <p>Contenido de ejemplo para el año {{ year }}.</p>
  </div>
</template>

<script>
export default {
  name: 'VotantesNacionalesAnio',
  props: {
    year: {
      type: String,
      required: true
    }
  }
}
</script>

<style scoped>
.page { padding: 24px; }
</style>
