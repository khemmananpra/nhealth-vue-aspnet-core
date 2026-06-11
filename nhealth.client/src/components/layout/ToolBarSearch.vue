<template>
  <template v-if="!device.isMobile.value">
    <div style="background-color: #f5f5f5; border-radius: 8px">
      <div class="container-xl p-2">
        <div class="row pt-2 pb-3">
          <div class="d-inline-flex gap-3 align-items-center" style="font-size: 16px; font-weight: 600">
            <span class="pi pi-search"></span>
            {{ $t("general.search") }}
          </div>
        </div>

        <slot />

        <div class="row pt-4 pb-2">
          <div class="col d-inline-flex justify-content-end gap-3">
            <Button severity="secondary" outlined class="no-shadow" @click.prevent="onClickClear">{{ $t("general.clear") }}</Button>
            <Button @click.prevent="onClickSearch">{{ $t("general.search") }}</Button>
          </div>
        </div>
      </div>
    </div>
  </template>
  <template v-else>
    <div class="container-fluid p-2">
      <div class="row p-2" style="background-color: #f5f5f5">
        <div class="col d-flex justify-content-between">
          <div class="mt-2"><Checkbox @input="() => onClickClear()" v-model="all_checked" binary input-id="check_for_all" class="me-2" /> All</div>
          <!-- @input="() => onChangeSelect(!!data.selected, data[props.dataKey])" -->
          <Button @click.prevent="onModalSearch">{{ $t("general.search") }}</Button>
        </div>
      </div>
      <div class="row">
        <div class="col">
          <template v-if="!modal.display">
            <div class="" v-for="(f, i) of field" :key="i">
              <Tag
                style="background: #ffffff; border: 1px solid #dbdbdb; border-radius: 8px; padding: 6px 12px; gap: 4px; color: #000000"
                class="mt-3"
                v-if="search_value[f]"
              >
                <span class="material-symbols-outlined"> search </span>
                <p class="mb-0 fw-normal">
                  <span class="text-capitalize">{{ f.replace("_", " ") }}: </span> {{ search_value[f] }}
                </p>
                <i class="pi pi-times text-xs" @click="onClearEachField(f)" style="cursor: pointer"></i>
              </Tag>
            </div>
          </template>
        </div>
      </div>
    </div>
  </template>

  <Dialog
    id="modalSearch"
    v-model:visible="modal.display"
    modal
    header="Search"
    :style="{ width: '100vw', height: '100%' }"
    position="top"
    class="m-0 full-modal"
  >
    <template #header>
      <div class="w-100 h-100 d-flex align-items-center">
        <h4 class="fw-bold text-white mb-0">{{ $t("general.search") }}</h4>
      </div>
    </template>
    <template #default>
      <slot />
    </template>
    <template #footer>
      <div class="row">
        <div class="col d-grid gap-2">
          <Button severity="secondary" outlined @click.prevent="onClickClear">{{ $t("general.clear") }}</Button>
        </div>
        <div class="col d-grid gap-2">
          <Button @click.prevent="onClickSearch">{{ $t("general.search") }}</Button>
        </div>
      </div>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useDevice } from "@/stores/device.store";
import { toastMsg } from "@/utils";

const toast = toastMsg();
const device = useDevice();

const emit = defineEmits<{
  (e: "on:search"): void | Promise<void>;
  (e: "on:clear"): void | Promise<void>;
}>();

const modal = ref({ display: false });
const all_checked = ref();

const props = defineProps({
  search_value: { type: Object, required: false },
  field: { type: Array, required: false },
});

function onClickSearch() {
  if (device.isMobile.value) {
    let _search = [];
    all_checked.value = null;

    for (let val of props.field) {
      if (props.search_value[val] !== "" && props.search_value[val] !== null && typeof props.search_value[val] !== "undefined") {
        _search.push(props.search_value[val]);
      }
    }

    if (_search.length === 0) {
      toast.error("Please input information before searching.");
    } else {
      modal.value.display = false;
      emit("on:search");
    }
  } else {
    emit("on:search");
  }
}
function onClickClear() {
  emit("on:clear");
}
function onClearEachField(field) {
  delete props.search_value[field];
  emit("on:search");
}
function onModalSearch() {
  modal.value.display = true;

  emit("on:search");
}
</script>

<style scoped>
.p-dialog .p-dialog-footer {
  border-top: 0;
  border-width: 0px 1px 1px 1px;
  border-style: solid;
  border-color: #f5f5f5;
  /* Shadow 10% */

  box-shadow: 0px 0px 8px rgba(0, 0, 0, 0.1);
}
</style>
