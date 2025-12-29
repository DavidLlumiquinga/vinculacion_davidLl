<template>
  <div class="page">
    <h1>Votantes Extranjero {{ year }}</h1>
    <p>Contenido de ejemplo para el año {{ year }}.</p>
  </div>
</template>

<script>
export default {
  name: 'VotantesExtranjerosAnio',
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
