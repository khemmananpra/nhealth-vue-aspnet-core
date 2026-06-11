<template>
  <NHealthPage :title="$t('report.repairStatus')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="validateSearch" @on:clear="clear" :default-collapse="false">
          <div class="row">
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

            <!-- <div class="col-12 col-md-4">
              <FormField :label="$t('report.asset_name')">
                  <InputText v-model="criteriaValue.asset_name" :placeholder="$t('report.asset_name', {pre: $t('cm.enter')})" />
              </FormField>
            </div> -->

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.category_name')">
                <Dropdown
                  v-model="criteriaValue.category_id"
                  :options="categoryOption"
                  :placeholder="$t('report.category_name', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px"
                  reset-filter-on-hide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.brand_name')">
                <Dropdown
                  v-model="criteriaValue.brand_id"
                  :options="brandOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('report.brand_name', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  ref="brandRef"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.model_name')">
                <Dropdown
                  v-model="criteriaValue.model_id"
                  :options="modelOptionWrap"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('report.model_name', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  ref="modelRef"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.serial')">
                <InputText v-model="criteriaValue.serial_no" :placeholder="$t('report.serial', { pre: $t('cm.enter') })" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.risk_level')">
                <Dropdown
                  v-model="criteriaValue.risk_level"
                  :options="riskLevelOption"
                  :placeholder="$t('report.risk_level', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px"
                  reset-filter-on-hide
                />
              </FormField>
            </div>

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
              <FormField :label="$t('report.result')">
                <Dropdown
                  v-model="criteriaValue.result_repair"
                  :options="repairResultOption"
                  :placeholder="$t('report.result', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px"
                  reset-filter-onHide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.urgent_status')">
                <Dropdown
                  v-model="criteriaValue.urgent_status"
                  :options="repairUrgentOption"
                  :placeholder="$t('report.urgent_status', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px"
                  reset-filter-onHide
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('report.work_order')">
                <InputText v-model="criteriaValue.work_order_no" :placeholder="$t('report.work_order', { pre: $t('cm.enter') })" />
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
              <Column :header="$t('report.tb.work_order')" field="work_order_no"></Column>
              <Column :header="$t('report.tb.repair_date')">
                <template #body="{ data }">
                  <span v-format:date="data.repair_date"></span>
                </template>
              </Column>
              <Column :header="$t('report.tb.code')" field="code"></Column>
              <Column :header="$t('report.tb.asset_id')" field="asset_id"></Column>
              <Column :header="$t('report.tb.category_name')" field="category_name"></Column>
              <Column :header="$t('report.tb.asset_name')" field="asset_name"></Column>
              <Column :header="$t('report.tb.brand_name')" field="brand_name"></Column>
              <Column :header="$t('report.tb.model_name')" field="model_name"></Column>
              <Column :header="$t('report.tb.risk_level')" field="risk_level"></Column>
              <Column :header="$t('report.customer')" field="hospital_name"></Column>
              <Column :header="$t('report.tb.department')" field="department_name"></Column>
              <Column :header="$t('report.tb.cause_of_failure')" field="symptom"></Column>
              <Column :header="$t('report.tb.repair_status')">
                <template #body="{ data }">
                  <span>{{ snakeCaseToCapitalCase(data.repair_status) }}</span>
                </template>
              </Column>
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
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useAssetService } from "@/services/asset.service";

import { useUserStore } from "@/stores/user.store";
import { useDevice } from "@/stores/device.store";
import { RepairStatusReq } from "@/services/model/report.model";
import { snakeCaseToCapitalCase } from "@/utils";

const device = useDevice();
const userStore = useUserStore();
const notification = useNotification();
const repairService = useRepairAssetService();
const departmentService = useDepartmentService();
const dataOptionService = useDataOptionService();
const router = useRouter();
const toast = toastMsg();
const stateDt = useStateDataTable("repair-status-report");
const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<RepairStatusReq>({});
const brandService = useBrandService();
const modelService = useModelService();
const assetSetvice = useAssetService();

const departmentOption = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const categoryOption = ref<Option[]>([]);

const reportReapirStatusOption = ref<Option[]>([]);
const riskLevelOption = ref<Option[]>([]);
const repairResultOption = ref<Option[]>([]);
const repairUrgentOption = ref<Option[]>([]);

const authData = parseJwt(userStore.token.value);
// const formRules = computed<ValidationArgs>(() => ({
//   year: { required },
// }));
// const v$ = useVuelidate(formRules, criteriaValue, { $autoDirty: true, $lazy: true });
const modelOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.brand_id != undefined) {
    return modelOption.value.filter((option) => option.key === criteriaValue.value.brand_id);
  } else {
    return modelOption.value;
  }
});

async function onLoad() {
  try {
    const [
      reportRepairStatusRes,
      repairResultStatusRes,
      urgentStatusRes,
      riskLevelRes,
      deptOptionRes,
      brandOptionRes,
      modelOptionRes,
      categoryOptionRes,
    ] = await Promise.all([
      dataOptionService.getReportRepairStatus(),
      dataOptionService.getRepairResultStatus(),
      dataOptionService.getUrgentStatus(),
      dataOptionService.getRiskLevel(),

      departmentService.getOption(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
      assetSetvice.getAssetCategoryOption(),
    ]);
    reportReapirStatusOption.value = reportRepairStatusRes.data.data;
    repairResultOption.value = repairResultStatusRes.data.data;
    repairUrgentOption.value = urgentStatusRes.data.data;
    riskLevelOption.value = riskLevelRes.data.data;

    departmentOption.value = deptOptionRes.data.data;
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
    categoryOption.value = categoryOptionRes.data.data;

    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria.value;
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
  const response = await repairService.getRepairStatisList({
    ...criteria,
    ...criteriaValue.value,
  });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);

  return response.data;
  // return { data:[] } as any;
}

function clear() {
  criteriaValue.value = {};
  dataTableRef.value?.search({ page_index: 0 });
}

async function onDownloadReport() {
  void repairService.downloadRepairStatisList({
    ...criteriaValue.value,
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
