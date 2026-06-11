<template>
  <NHealthPage :title="$t('report.totalRepairByYear')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="validateSearch" @on:clear="clear" :default-collapse="false">
          <div class="row">
            <div class="col-12 col-md-4">
              <FormField :label="$t('report.department')">
                <Dropdown
                  v-model="criteriaValue.department_name"
                  :options="departmentOption"
                  :placeholder="$t('report.department', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  option-label="name"
                  option-value="name"
                  style="height: 40px"
                  reset-filter-on-hide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.budget_year')">
                <Calendar
                  v-model="criteriaValue.budget_year"
                  view="year"
                  dateFormat="yy"
                  :placeholder="$t('report.budget_year', { pre: $t('cm.select') })"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.repair_status')">
                <Dropdown
                  v-model="criteriaValue.repair_status"
                  :options="reportReapirStatusOption"
                  :placeholder="$t('report.repair_status', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px"
                  reset-filter-onHide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.code')">
                <InputText v-model="criteriaValue.code" :placeholder="$t('report.code', { pre: $t('cm.enter') })" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.asset_id')">
                <InputText v-model="criteriaValue.asset_id" :placeholder="$t('report.asset_id', { pre: $t('cm.enter') })" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.asset_name')">
                <InputText v-model="criteriaValue.asset_name" :placeholder="$t('report.asset_name', { pre: $t('cm.enter') })" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('cm.dateTimeFrom')">
                <Calendar v-model="criteriaValue.request_date_from" :placeholder="$t('cm.dateTimeFrom', { select: $t('cm.select') })" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('cm.dateTimeTo')">
                <Calendar v-model="criteriaValue.request_date_to" :placeholder="$t('cm.dateTimeTo', { select: $t('cm.select') })" />
              </FormField>
            </div>

            <div class="col-12 col-md-4"></div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('report.work_order')">
                <InputText v-model="criteriaValue.work_order_no" :placeholder="$t('report.work_order', { pre: $t('cm.enter') })" />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.asset_type')">
                <Dropdown
                  v-model="criteriaValue.asset_type_id"
                  :options="assetTypeOptions"
                  option-label="name"
                  option-value="code"
                  placeholder="Select Asset Type"
                  :filter="true"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.category')">
                <Dropdown
                  v-model="criteriaValue.category_id"
                  :options="categoryOptionWrap"
                  option-label="name"
                  option-value="code"
                  placeholder="Select Category"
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
            <MyDataTable
              ref="dataTableRef"
              dataKey="uuid"
              :search-function="search"
              :initial-pagination="stateDt.pagination?.value"
              :hiddenAllButton="true"
              :remote="true"
              :rowStyle="rowStyle"
              class="my-report"
              show-footer-group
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
              <Column :header="$t('report.tb.date')">
                <template #body="{ data }">
                  <span v-format:date="data.request_date"></span>
                </template>
              </Column>
              <Column :header="$t('report.tb.work_order')" field="work_order_no"></Column>
              <Column :header="$t('report.tb.code')" field="code"></Column>
              <Column :header="$t('report.tb.asset_id')" field="asset_id"></Column>
              <Column :header="$t('report.tb.category_name')" field="category_name_en"></Column>
              <Column :header="$t('report.tb.asset_name')" field="asset_name"></Column>
              <Column :header="$t('report.tb.brand_name')" field="brand_name"></Column>
              <Column :header="$t('report.tb.model_name')" field="model_name"></Column>
              <Column :header="$t('report.tb.serial')" field="serial_no"></Column>
              <Column :header="$t('cm.hospital')" field="hospital_name"></Column>
              <Column :header="$t('report.tb.department')" field="department_name"></Column>
              <Column :header="$t('report.tb.repair_status')">
                <template #body="{ data }">
                  <span>{{ snakeCaseToCapitalCase(data.repair_status) }}</span>
                </template>
              </Column>
              <Column :header="$t('report.tb.budget_year')" field="budget_year"></Column>
              <Column
                :header="$t('report.cost')"
                class="text-end"
                style="padding-right: 1.3rem !important; width: 8% !important; background: #f8f9fa !important"
                alignFrozen="right"
                frozen
              >
                <template #body="{ data }">
                  <span>{{ numberWithComma(data.cost) }}</span>
                </template>
              </Column>
              <template #my-column-foot>
                <Row v-if="summaryTotal?.cost !== undefined">
                  <Column :footer="$t('report.tb.total_cost')" :colspan="13" footer-style="text-align:start" />
                  <Column
                    :footer="String(numberWithComma(summaryTotal?.cost || 0))"
                    footer-style="text-align:end; padding-right: 1.3rem;"
                    frozen
                    alignFrozen="right"
                  />
                </Row>
              </template>
            </MyDataTable>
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
import { useAssetService } from "@/services/asset.service";
import { Option } from "@/services/model/common.model";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { parseJwt } from "@/utils/index";
import { useRepairAssetService } from "@/services/repair.service";
import { useDepartmentService } from "@/services/department.service";
import { useDataOptionService } from "@/services/data-options.service";
import { useUserStore } from "@/stores/user.store";
import moment from "moment";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required, minValue } from "@vuelidate/validators";
import { useDevice } from "@/stores/device.store";
import { ReportTotalReapirJobsReq, ReportTotalReapirJobsSumRes } from "@/services/model/report.model";
import { snakeCaseToCapitalCase, numberWithComma } from "@/utils";
const device = useDevice();
const userStore = useUserStore();
const notification = useNotification();
const repairService = useRepairAssetService();
const departmentService = useDepartmentService();
const dataOptionService = useDataOptionService();
const assetService = useAssetService();
const router = useRouter();
const toast = toastMsg();
const stateDt = useStateDataTable("report-performance-report");
const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<ReportTotalReapirJobsReq>({});
const summaryTotal = ref<ReportTotalReapirJobsSumRes>({});
const reportReapirStatusOption = ref<Option[]>([]);
const departmentOption = ref<Option[]>([]);
const assetTypeOptions = ref<Option[]>([]);
const categoryOptions = ref<Option[]>([]);
const categoryOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.asset_type_id != undefined) {
    return categoryOptions.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
  } else {
    return categoryOptions.value;
  }
});

const authData = parseJwt(userStore.token.value);
// const formRules = computed<ValidationArgs>(() => ({
//   year: { required },
// }));
// const v$ = useVuelidate(formRules, criteriaValue, { $autoDirty: true, $lazy: true });

async function onLoad() {
  try {
    const [reportRepairStatusRes, deptOptionRes, assetTypeRes, categoryRes] = await Promise.all([
      dataOptionService.getReportRepairStatus(),
      departmentService.getOption(),
      assetService.getAssetTypeOption(),
      assetService.getAssetCategoryOption(),
    ]);
    reportReapirStatusOption.value = reportRepairStatusRes.data.data;
    departmentOption.value = deptOptionRes.data.data;
    assetTypeOptions.value = assetTypeRes.data.data;
    categoryOptions.value = categoryRes.data.data;
    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria.value;
      criteriaValue.value.budget_year = !!criteriaValue.value.budget_year ? new Date(String(criteriaValue.value.budget_year)) : null;
      criteriaValue.value.request_date_from = !!criteriaValue.value.request_date_from
        ? new Date(String(criteriaValue.value.request_date_from))
        : null;
      criteriaValue.value.request_date_to = !!criteriaValue.value.request_date_to ? new Date(String(criteriaValue.value.request_date_to)) : null;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function validateSearch() {
  // const valid = await v$.value.$validate();
  // if (!valid) {
  //   toast.warning("Please fill the data remaining");
  //   return;
  // } else
  dataTableRef.value?.search({ page_index: 0 });
}

async function search(criteria: any) {
  const response = await repairService.getTotalRepairJobsList({
    ...criteria,
    ...criteriaValue.value,
    budget_year: (!!criteriaValue.value?.budget_year && moment(criteriaValue.value.budget_year).format("YYYY")) || null,
  });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);

  const { source, total } = response.data.data as any;
  summaryTotal.value = total;
  return source;
  // return { data:[] } as any;
}

function clear() {
  criteriaValue.value = {};
  dataTableRef.value?.search({ page_index: 0 });
}

async function onDownloadReport() {
  void repairService.downloadTotalRepairJobsList({
    ...criteriaValue.value,
    budget_year: (!!criteriaValue.value?.budget_year && moment(criteriaValue.value.budget_year).format("YYYY")) || null,
  });
}

const rowStyle = (data: any) => {
  if (data.year_month === "Grand Total:") {
    return { fontWeight: "bold", fontStyle: "italic", backgroundColor: "#f8f9fa", outline: "none" };
  }
};
</script>

<style lang="scss" scoped>
:deep(.p-btn--link) {
  border: none;
  background-color: transparent;
  box-shadow: none !important;
  font-size: clamp(0.698rem, 0.68vw, 14px);
  color: var(--primary-color);
}

:deep(.my-report .p-datatable .p-datatable-tbody > tr > td) {
  text-align: left;
  border: 1px solid #fff;
  border-width: 0 0 1px 0;
  padding: 1rem 1rem;
  vertical-align: baseline;
  padding-top: 0.7rem !important;
}
</style>
