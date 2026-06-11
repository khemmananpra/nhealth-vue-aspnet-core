<template>
  <MyDataTable
    ref="dataTableRef"
    class="tb-pmcal-child"
    @on:paging="onChangePage"
    :title="titleHeader"
    :search-function="onSearch"
    :initial-search="false"
    :initial-pagination="paginationd"
    hidden-all-button
    show-row-number
  >
    <!-- <Column :header="`${$t('general.no')}`" style="width: 8%">
      <template #body="{ index }">
        <span class="text-capitalize">{{ index + 1 }}</span>
      </template>
    </Column> -->
    <Column :header="`${$t('pm_cal.work_order')}`" field="work_order_no" style="width: 15%"></Column> 
    <Column :header="`${$t('general.ticket_no')}`" field="ticket_no" style="width: 10%"></Column> 
    <Column :header="`${$t('general.plan_date')}`" field="plan_date" style="width: 15%">
      <template #body="{ data }">
        <span>{{ moment(data.plan_date).format("DD/MM/YYYY") }}</span>
      </template>
    </Column>
    <!-- <Column :header="`${$t('general.plan_action')}`" field="action_plan" style="width: 12%"></Column>  -->
    <Column :header="`${$t('general.status')}`" field="status" style="width: 15%" >
      <template #body="{ data }">
        <!-- <AssestItemStatus :status="data.asset_status" /> -->
        <span>{{ snakeCaseToCapitalCase(data.status) }}</span>
      </template>
    </Column>
    <Column :header="`${$t('cm.file')}`" field="files" style="width: 25%">
      <template #body="{ data }">
        <div v-for="(file, index) of (data?.files || [])" :key="file.file_uuid" class="d-flex flex-column gap-2" style="margin-bottom: 4px !important;">
          <Button :label="$t('cm.request')" link class="p-0 p-btn--link text-start align-items-baseline" @click="handleDownloadReport(file)">
            <template #default>
              <span class="material-symbols-outlined"> download </span>
              &nbsp;
              <span class="p-button-label" data-pc-section="label">  {{ file.file_name }}</span>
            </template>
          </Button>
        </div>
        <!-- <AssestItemStatus :status="data.asset_status" /> -->
      </template>
    </Column>
    <Column :header="`${$t('general.remark')}`" field="remark" style="width: 20%" ></Column>
  </MyDataTable>
</template>

<script setup lang="ts">
import MyDataTable from "@/components/content/MyDataTable.vue";
import { useAssetService } from "@/services/asset.service";
import { snakeCaseToCapitalCase, toastMsg } from "@/utils";
import { ref } from "vue";
import moment from "moment";
import { AssetItemsPmCalWorkOrderFileResponse, AssetItemsSearchPmCalResponse } from "@/services/model/asset.model";

const toast = toastMsg();
const assetService = useAssetService();

const dataTableRef = ref<typeof MyDataTable | null>(null);
const paginationd = ref({
  page_size: 10,
  page_index: 1,
  total_records: 0,
});

const props = defineProps({
  assetUuid: { type: String, required: true },
  planAction: { type: String, required: true },
  titleHeader: { type: String, default: undefined },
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
  let response = await assetService.searchPmCalPlanAction({ ...criteria, asset_uuid: props.assetUuid, plan_action: props.planAction });
  return response.data;
}

function onChangePage(e:any) {
  //   console.log(e, "onPaging");
  localStorage.setItem("page_size", e.rows);
  localStorage.setItem("page_index", e.page);
}

function handleDownloadReport(val: AssetItemsPmCalWorkOrderFileResponse) {
  const { file_uuid } = val;
  void assetService.downloadRepairReport(file_uuid || "").catch((err) => {
    //console.log(err);
  });
}
</script>

<style lang="scss">
  .tb-pmcal-child .p-datatable .p-datatable-tbody > tr > td {
    text-align: left;
    border: 1px solid #fff;
    border-width: 0 0 1px 0;
    padding: 1rem 1rem;
    vertical-align: top;
  }
</style>