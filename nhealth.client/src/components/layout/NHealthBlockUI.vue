<template>
  <div class="nhealth-block-ui">
      <div class="block-ui" v-if="blocked" ></div>
      <slot />
  </div>
</template>
 

<script setup lang="ts">
import { computed, onBeforeMount } from "vue"; 

const props = defineProps({
  isBlock: { type: Boolean, default: true }, 
});

// const loading = ref(true);
const blocked = computed<boolean>(() => !!props.isBlock );

onBeforeMount(async () => {
  // 
});
</script>

<style lang="scss" scoped>
  .nhealth-block-ui {
    position: relative;
    .block-ui{
      position: absolute;
      top: 0;
      left: 0;
      background-color: #bcbcbc5e;
      width: 100%;
      height: 100%;
      z-index: 12;
      border-radius: 6px;
      cursor: not-allowed;      
    } 
  }
</style>
