<template>
  <MyDataTable
    ref="dataTableRef"
    @on:paging="onChangePage"
    :search-function="onSearch"
    :initial-search="false"
    :initial-pagination="paginationd"
    hidden-all-button
    hidden-header
  >
    <Column :header="`${$t('general.no')}`" style="width: 60px">
      <template #body="{ index }">
        <span class="text-capitalize">{{ index + 1 }}</span>
      </template>
    </Column>
    <Column :header="`${$t('general.plan_date')}`" field="plan_date" style="width: 100px">
      <template #body="{ data }">
        <span>{{ moment(data.plan_date).format("DD/MM/YYYY") }}</span>
      </template>
    </Column>
    <Column :header="$t('general.plan_start_date')" field="start_plan_date" style="width: 100px">
      <template #body="{ data }">
        <span>{{ moment(data.start_plan_date).format("DD/MM/YYYY") }}</span>
      </template>
    </Column>
    <Column :header="$t('general.plan_end_date')" field="end_plan_date" style="width: 100px">
      <template #body="{ data }">
        <span>{{ moment(data.end_plan_date).format("DD/MM/YYYY") }}</span>
      </template>
    </Column>
    <Column :header="`${$t('asset.code')}`" field="code"></Column>
    <Column :header="`${$t('general.plan_action')}`" field="action_plan" style="width: 100px"></Column>
    <Column header="PM" field="pm_status" style="width: 160px">
      <template #body="{ data }">
        <div class="d-flex align-items-center gap-2">
          <!-- v-if="data?.pm_status?.toLowerCase() === 'approved'" -->
          <span class="text-capitalize">{{ data?.pm_status }}</span>
          <Button
            icon="pi pi-download"
            outlined
            aria-label="Download"
            style="box-shadow: none; height: 24px; width: 24px"
            v-if="data?.pm_status?.toLowerCase() === 'approved'"
            @click="handleDownloadReport({ ...data, doc_type: 'PM', doc_no: data.pm_no })"
          />
        </div>
      </template>
    </Column>
    <Column header="CAL" field="cal_status" style="width: 160px">
      <template #body="{ data }">
        <div class="d-flex align-items-center gap-2">
          <!-- v-if="data?.pm_status?.toLowerCase() === 'approved'" -->
          <span class="text-capitalize">{{ data?.cal_status }}</span>
          <Button
            icon="pi pi-download"
            outlined
            aria-label="Download"
            style="box-shadow: none; height: 24px; width: 24px"
            v-if="data?.cal_status?.toLowerCase() === 'approved'"
            @click="handleDownloadReport({ ...data, doc_type: 'CAL', doc_no: data.cal_no })"
          />
        </div>
      </template>
    </Column>
    <Column :header="`${$t('general.status')}`" field="status">
      <template #body="{ data }">
        <!-- <AssestItemStatus :status="data.asset_status" /> -->
        <span class="text-capitalize">{{ data.status }}</span>
      </template>
    </Column>
    <Column :header="`${$t('general.remark')}`" field="remark"></Column>
  </MyDataTable>
</template>

<script setup lang="ts">
import MyDataTable from "@/components/content/MyDataTable.vue";
import { useAssetService } from "@/services/asset.service";
import { toastMsg } from "@/utils";
import { ref } from "vue";
import moment from "moment";
import { AssetItemsSearchPmCalResponse } from "@/services/model/asset.model";

const toast = toastMsg();
const assetService = useAssetService();

const dataTableRef = ref<typeof MyDataTable | null>(null);
const paginationd = ref({
  page_size: 10,
  page_index: 0,
  total_records: 0,
});

const props = defineProps({
  assetUuid: { type: String, required: true },
});

defineExpose({
  search,
});

// onMounted(async () => {
//   try {
//     console.log(  "mounted" )
//     await dataTableRef.value?.search(paginationd.value, true);

//   } catch (err) {
//     toast.warning("get data fail");
//     // notification.error({ error: err });
//   }
// });

async function search() {
  await dataTableRef.value?.search();
}

async function onSearch(criteria: any) {
  let response = await assetService.searchPmCal({ ...criteria, asset_uuid: props.assetUuid });
  return response.data;
}

function onChangePage(e) {
  //   console.log(e, "onPaging");
  localStorage.setItem("page_size", e.rows);
  localStorage.setItem("page_index", e.page);
}

function handleDownloadReport(val: AssetItemsSearchPmCalResponse & { doc_type: string; doc_no: string }) {
  const { action_plan, doc_type: request_type, doc_no } = val;

  assetService.downloadPmCalReport({ request_type, doc_no }).catch((err) => {
    //console.log(err);
  });
}
</script>
