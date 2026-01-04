<template>
  <div class="page">
    <h1 class="titulo-seccion">Votantes Extranjeros {{ year }}</h1>
    <div class="content">
      <p>Contenido de ejemplo para el año {{ year }}.</p>
    </div>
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
.page {
  padding: 2rem;
  background-color: var(--bg-light);
  min-height: calc(100vh - 200px);
}

.titulo-seccion {
  font-family: var(--font-titles);
  color: var(--color-primary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  text-align: center;
  margin-bottom: 2rem;
  font-size: 2.5rem;
}

.content {
  max-width: 1000px;
  margin: 0 auto;
  background-color: #fff;
  padding: 2rem;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

.content p {
  font-family: var(--font-body);
  color: var(--text-main);
  line-height: 1.6;
  font-size: 1rem;
}
</style>
