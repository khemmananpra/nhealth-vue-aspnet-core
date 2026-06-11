<template>
    <template v-if="loading">
      <slot name="loading"> 
        <Loader :is-loading="loading" loading-text="Loading..."></Loader>      
      </slot>
    </template>
    <template v-else>
      <div class="nhealth-page container-fluid d-flex flex-column p-3 py-md-4 px-md-5 gap-3 full-layout">
        <div class="row pt-2 pb-2" v-if="props.title">
          <div class="col d-flex justify-content-between align-items-center">
            <div class="d-inline-flex">
              <slot name="title-left">
                <div style="font-size: 32px; font-weight: 700">{{ props.title }}</div>
              </slot>
            </div>
            <div class="d-inline-flex" v-if="$slots['title-right']">
              <slot name="title-right" />
            </div>
          </div>
        </div>
  
        <slot />
      </div>
    </template>
  </template>
  
  <script setup lang="ts">
  import { onBeforeMount, PropType, ref } from "vue";
  import Loader from "@/components/layout/Loader.vue"
  const props = defineProps({
    title: { type: String, required: false },
    onLoad: { type: Function as PropType<() => Promise<void>>, required: false },
  });
  
  const loading = ref(true);
  
  onBeforeMount(async () => {
    if (typeof props.onLoad === "function") {
      await props.onLoad();
    }
  
    setTimeout(()=> { loading.value = false; }, 400);
  });
  </script>
  
  <style scoped></style>
  