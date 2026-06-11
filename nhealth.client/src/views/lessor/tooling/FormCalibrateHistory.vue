<template>
  <MyDataTable
    ref="dataTableRef"
    @on:paging="onChangePage"
    :search-function="onSearch"
    :initial-search="false"
    :initial-pagination="paginationd"
    :rang-paging="[5]"
    :custom-paging="`CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink`"
    hidden-all-button
  >
    <Column :header="$t('master.tb.cal_date')" field="cal_date" style="width: 15%">
      <template #body="{ data }">
        <span v-format:date="data.cal_date"></span>
      </template>
    </Column>
    <Column :header="$t('master.tb.next_cal_date')" field="next_cal_date" style="width: 15%">
      <template #body="{ data }">
        <span v-format:date="data.next_cal_date"></span>
      </template>
    </Column>
    <Column :header="$t('master.tb.calibrated_by')" field="calibrated_by" style="width: 25%"></Column>
    <Column :header="$t('master.tb.certificate_no')" field="certificate_no" style="width: 15%"></Column>
    <Column :header="$t('master.tb.certificate_file')" field="certificate_file" ></Column>
    <Column :header="`${$t('general.action')}`" field="other" style="width: 100px; text-align: center;">
      <template #body="{ data }">
        <div class="d-flex align-items-center gap-2">
          <button 
            outlined
            aria-label="Download"
            style="box-shadow: none; height: 24px; width: 25px"
            v-if="!!data?.file_uuid"
            @click="handleDownloadReport(data)"
            class="bn-sub"
          >
            <i class="pi pi-download"></i>
          </button>
        </div>
      </template>
    </Column>
  </MyDataTable> 
</template>

<script setup lang="ts">
import MyDataTable from "@/components/content/MyDataTable.vue";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import { useAssetService } from "@/services/asset.service"; 
import { onMounted, ref } from "vue";
import { ToolingListResponse, CalibrationListResponse } from "@/services/model/tooling.model";
import { useToolingService } from "@/services/tooling.service"; 
const assetService = useAssetService();
const toolingService = useToolingService();

const dataTableRef = ref<typeof MyDataTable | null>(null);
const fileUploadImageRef = ref<typeof MyFileUpload | null>(null);

const paginationd = ref({
  page_size: 10,
  page_index: 0,
  total_records: 0,
});

const props = defineProps({
  uuid: { type: String, required: true },
});


defineExpose({
  search,
});
onMounted(async () => {
  try {
    search()
  } catch (e) {}
});

async function search() {
  await dataTableRef.value?.search();
}

async function onSearch(criteria: any) { 
  let response = await toolingService.searchCalibration({ ...criteria, tooling_uuid: props.uuid });
  return response.data;
}

function onChangePage(e: any) {
  localStorage.setItem("page_size", e.rows);
  localStorage.setItem("page_index", e.page);
} 

function handleDownloadReport(val: ToolingListResponse) {
  const { file_uuid } = val;
  void assetService.downloadRepairReport(file_uuid || "").catch((err) => {
    console.log(err);
  });
} 
</script>

<style lang="scss">
.txt-end {
  text-align: right !important;
  padding-right: 1.3rem !important;

  .p-column-header-content {
    justify-content: end;
  }
}
.bn-sub{
  border-radius: 8px;
  border: 1px solid var(--primary-color);
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #ffffff;
  box-sizing: border-box;
  box-shadow: 1px;
  color: var(--primary-color);
  .pi {
    font-size: 1rem;
  }
}
.bn-sub:hover {
  background: var(--primary-color-hover) !important;
  color: #ffffff !important;
  border: 1px solid var(--primary-color-hover) !important;
}
</style>
