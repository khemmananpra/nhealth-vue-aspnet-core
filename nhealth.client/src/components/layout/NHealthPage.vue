<template>
  <template v-if="(loadingPage || loading || loadingManual)">
    <slot name="loading"> 
      <Loader :is-loading="(loadingPage || loading || loadingManual)" loading-text="Loading..." ></Loader>
    </slot>
  </template>
  <template v-if="!loadingPage">
    <div class="nhealth-page container-xl container-fluid d-flex flex-column p-3 py-md-4 px-md-5 gap-3">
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
import { onBeforeMount, PropType, provide, ref } from "vue";
import Loader from "@/components/layout/Loader.vue"


const props = defineProps({
  title: { type: String, required: false },
  onLoad: { type: Function as PropType<() => Promise<void>>, required: false },
  loading: { type: Boolean, required:false, default: false }
});

// const loading = ref(true);
const loadingPage = ref(true);
const loadingManual = ref(false);

const startLoading = () => { 
  // console.log("loading start worked", new Date)
  loadingManual.value = true 
};
const stopLoading = () => { 
  // console.log("loading stop worked", new Date)
  // loadingPage.value = false;
  setTimeout(()=> { loadingManual.value = false; }, 400);
}
const isLoading = () => {
  return loadingManual.value;
}

provide("startLoading", startLoading);
provide("stopLoading", stopLoading);
provide("isLoading", isLoading);

onBeforeMount(async () => {
  if (typeof props.onLoad === "function") {
    await props.onLoad();
  }

  setTimeout(()=> { loadingPage.value = false; }, 400);
});
</script>

<style scoped></style>
