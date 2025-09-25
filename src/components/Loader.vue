<template>
  <div v-if="loader" class="loader-overlay">
    <v-progress-circular
      indeterminate
      color="primary"
      size="64"
    ></v-progress-circular>
  </div>
</template>

<script>
import eventBus from "@/stores/mitt";

export default {
  name: "Loader",
  data() {
    return {
      loader: false
    };
  },
  methods: {
    startLoader() {
      this.loader = true;
    },
    finishLoad() {
      this.loader = false;
    }
  },
  mounted() {
    eventBus.on('start-loader', this.startLoader);
    eventBus.on('finish-loader', this.finishLoad);
  },
  beforeUnmount() {
    eventBus.off('start-loader', this.startLoader);
    eventBus.off('finish-loader', this.finishLoad);
  }
};
</script>

<style scoped>
.loader-overlay {
  position: fixed;
  inset: 0; /* cobre toda a tela */
  background-color: rgba(0, 0, 0, 0.5); /* escurece com opacidade */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999; /* fica acima de tudo */
}
</style>
