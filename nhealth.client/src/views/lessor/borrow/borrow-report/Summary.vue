<template>
  <NHealthPage :title="$t('menus.borrow.borrowReport')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear" :default-collapse="false">
          <div class="row">
            <div class="col-12 col-md-4">
              <FormField :label="$t('general.year', { msg: `(${$t('cm.start')})` })" path="year" :vee-validate="v$">
                <Calendar
                  v-model="criteriaValueMoc.year"
                  view="year"
                  dateFormat="yy"
                  showIcon
                  @click="clearYear"
                  :placeholder="$t('general.year', { select: $t('cm.enter'), msg: `(${$t('cm.start')})` })"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('general.month', { msg: `(${$t('cm.end')})` })">
                <Calendar
                  v-model="criteriaValueMoc.month"
                  view="month"
                  dateFormat="MM"
                  panel-class="hide-head-navigate"
                  showIcon
                  @click="clearMonth"
                  :placeholder="$t('general.month', { select: $t('cm.enter'), msg: `(${$t('cm.end')})` })"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4"></div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('business.unit.hospital_name', { msg: `(${$t('cm.end')})` })">
                <InputText v-model="authData.hospital_name" disabled />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.asset_type')">
                <Dropdown
                  v-model="criteriaValueMoc.asset_type_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="assetTypeOptions"
                  :placeholder="$t('asset.asset_type', { select: $t('cm.select') })"
                  :filter="true"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.category')">
                <Dropdown
                  v-model="criteriaValueMoc.category_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="categoryOptionWrap"
                  :placeholder="$t('asset.category', { select: $t('cm.select') })"
                  :filter="true"
                />
              </FormField>
            </div>
          </div>
        </FormSearch>
      </div>
    </div>
    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <div class="container-xl container-fluid">
              <div class="row">
                <div class="col">
                  <MyDataTable
                    ref="dataTableRef"
                    :search-function="search"
                    :initial-pagination="stateDt.pagination?.value"
                    :hiddenAllButton="true"
                    :remote="true"
                  >
                    <template #header-right>
                      <Button
                        icon="pi pi-file-excel"
                        severity="secondary"
                        outlined
                        size="small"
                        :label="$t('general.download_report')"
                        @click="onDownloadReport()"
                      />
                    </template>
                    <Column :header="$t('borrow.report.year_month')" sortable field="year">
                      <template #body="{ data }">
                        <span> {{ data.year }}/{{ formatMonth(data.month) }}</span>
                      </template>
                    </Column>
                    <Column :header="$t('business.unit.hospital_name')" field="hospital_name"></Column>
                    <Column :header="$t('borrow.tb.asset_type_name')" sortable field="asset_type_name_en"></Column>
                    <Column :header="$t('borrow.tb.category_name')" sortable field="category_name_en"></Column>
                    <Column :header="$t('general.total_qty')" field="max_item_pool"></Column>
                    <Column :header="$t('borrow.tb.minimum_available')" sortable field="minimum_available"></Column>
                  </MyDataTable>
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
  </NHealthPage>
</template>
<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import FormSearch from "@/components/content/FormSearch.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { GetBorrowReportSummaryReq, GetBorrowReportSummarySendIntReq } from "@/services/model/borrow-report.model";
import { useBookingAssetService } from "@/services/borrow-asset.service";
import { toastMsg } from "@/utils";
import { capitalize, computed, ref } from "vue";
import { Option } from "@/services/model/common.model";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import moment from "moment";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required, minValue } from "@vuelidate/validators";
import { useUserStore } from "@/stores/user.store";
import { parseJwt } from "@/utils/index";
import { useAssetService } from "@/services/asset.service";

const assetService = useAssetService();
const userStore = useUserStore();
const authData = parseJwt(userStore.token.value);
const notification = useNotification();
const criteriaValue = ref<GetBorrowReportSummarySendIntReq>({});
const criteriaValueMoc = ref<GetBorrowReportSummaryReq>({});
const assetTypeOptions = ref<Option[]>([]);
const categoryOptions = ref<Option[]>([]);
const dataTableRef = ref<typeof MyDataTable | null>(null);
const stateDt = useStateDataTable("borrow-asset-report");
const borrowServive = useBookingAssetService();
const toast = toastMsg();
const formRules = computed<ValidationArgs>(() => ({
  year: { required },
}));
const v$ = useVuelidate(formRules, criteriaValueMoc, { $autoDirty: true, $lazy: true });

const categoryOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.asset_type_id != undefined) {
    return categoryOptions.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
  } else {
    return categoryOptions.value;
  }
});

async function onLoad() {
  try {
    const assetTypeOptionRes = await assetService.getAssetTypeOption();
    assetTypeOptions.value = assetTypeOptionRes.data.data;
    criteriaValueMoc.value.year = !!criteriaValueMoc.value.year ? new Date(String(criteriaValueMoc.value.year)) : new Date();
    const [assetTypeRes, categoryRes] = await Promise.all([assetService.getAssetTypeOption(), assetService.getAssetCategoryOption()]);
    assetTypeOptions.value = assetTypeRes.data.data;
    categoryOptions.value = categoryRes.data.data;

    if (stateDt.criteria?.value) {
      criteriaValueMoc.value = stateDt.criteria.value;
      criteriaValueMoc.value.year = !!criteriaValueMoc.value.year ? new Date(String(criteriaValueMoc.value.year)) : new Date();
      criteriaValueMoc.value.month = !!criteriaValueMoc.value.month ? new Date(String(criteriaValueMoc.value?.month)) : null;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function search(criteria: any) {
  const response = await borrowServive.getMedicalEquipmentAvailabilityList({
    ...criteria,
    ...criteriaValue.value,
    year: (!!criteriaValueMoc.value?.year && moment(criteriaValueMoc.value.year).format("YYYY")) || null,
    month: (!!criteriaValueMoc.value?.month && moment(criteriaValueMoc.value?.month).format("MM")) || null,
    asset_type_id: criteriaValueMoc.value.asset_type_id,
    category_id: criteriaValueMoc.value.category_id,
  });

  stateDt!.updateLastSearch(criteria, criteriaValueMoc.value);
  return response.data;
}

function clear() {
  criteriaValueMoc.value = {};
  const currentYear = new Date().getFullYear();
  let criteriaReq: GetBorrowReportSummaryReq = {
    ...criteriaValue,
    year: currentYear.toString(),
    month: undefined,
    asset_type_id: undefined,
    category_id: undefined,
  };
  criteriaValueMoc.value = criteriaReq;
  dataTableRef.value?.search({ page_index: 0 });
}
function clearYear() {
  criteriaValueMoc.value.year = undefined;
}
function clearMonth() {
  criteriaValueMoc.value.month = undefined;
}

async function onDownloadReport() {
  void borrowServive.downloadMedicalEquipmentAvailabilityReport({
    ...criteriaValue.value,
    year: (!!criteriaValueMoc.value?.year && moment(criteriaValueMoc.value.year).format("YYYY")) || null,
    month: (!!criteriaValueMoc.value?.month && moment(criteriaValueMoc.value?.month).format("MM")) || null,
    asset_type_id: criteriaValueMoc.value.asset_type_id,
    category_id: criteriaValueMoc.value.category_id,
  });
}
function formatMonth(month) {
  return month < 10 ? `0${month}` : month;
}
</script>
