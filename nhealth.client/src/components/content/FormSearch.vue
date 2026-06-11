<template>
  <Panel :header="$t('general.search')" toggleable :collapsed="collapsed" style="" class="n-health-form-search">
    <div class="container container-fluid">
      <slot />
      <div class="row pt-4">
        <div class="col d-inline-flex justify-content-end gap-3">
          <Button :label="$t('general.search')" icon="pi pi-search" @click.prevent="onClickSearch" v-if="!hiddenSearchButton" />
          <Button
            severity="secondary"
            outlined
            :label="$t('general.clear')"
            icon="pi pi-times"
            @click.prevent="onClickClear"
            v-if="!hiddenCancelButton"
          />
        </div>
      </div>
    </div>
  </Panel>
  
</template>

<script setup lang="ts">
import { ref } from "vue";

const props = defineProps({
  title: { type: String, default: "Search" },
  defaultCollapse: { type: Boolean, default: true },
  hiddenSearchButton: { type: Boolean, default: false },
  hiddenCancelButton: { type: Boolean, default: false },
});

const emit = defineEmits<{
  (e: "on:search"): void | Promise<void>;
  (e: "on:clear"): void | Promise<void>;
}>();

const collapsed = ref(props.defaultCollapse);

function onClickSearch() {
  emit("on:search");
}

function onClickClear() {
  emit("on:clear");
}
</script>

<style lang="scss" >

.n-health-form-search {
  &.p-panel{
    border-radius: 6px;
    border: 1px solid #f8f9fa;
    background: #f8f9fa;
    box-shadow: 1px 1px 6px 0px rgba(0, 0, 0, 0.1) !important;
  }
  &.p-panel.p-panel-toggleable .p-panel-header {
    padding: .5rem 8px;
    border: 0;
    border-radius: 6px;
  }
  &.p-panel .p-panel-content {
    padding: 1.25rem;
    border: 0px solid #dee2e6; 
    border-top: 1px solid #dee2e6;
  }
}

</style>
