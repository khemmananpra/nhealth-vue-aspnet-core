<template>
  <NHealthPage :title="$t('report.decommissionByRepairCost')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="validateSearch" @on:clear="clear" :default-collapse="false">
          <div class="row"> 

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.department')">
                <Dropdown
                  v-model="criteriaValue.department_id"
                  :options="departmentOption"
                  :placeholder="$t('report.department', {pre: $t('cm.selectAll'), suf: $t('cm.allResult')})"
                  :filter="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px;"
                  reset-filter-on-hide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.asset_id')">
                  <InputText v-model="criteriaValue.asset_id" :placeholder="$t('report.asset_id', {pre: $t('cm.enter')})" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.code')">
                  <InputText v-model="criteriaValue.code" :placeholder="$t('report.code', {pre: $t('cm.enter')})" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.asset_name_repair_cost_by')">
                  <InputText v-model="criteriaValue.asset_name" :placeholder="$t('report.asset_name_repair_cost_by', {pre: $t('cm.enter')})" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.brand_name')">
                <Dropdown
                  v-model="criteriaValue.brand_id"
                  :options="brandOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('report.brand_name', {pre: $t('cm.selectAll'), suf: $t('cm.allResult')})"
                  :filter="true"
                  ref="brandRef"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.model_repair_cost_by')">
                <Dropdown
                  v-model="criteriaValue.model_id"
                  :options="modelOptionWrap"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('report.model_repair_cost_by', {pre: $t('cm.selectAll'), suf: $t('cm.allResult')})"
                  :filter="true"
                  ref="modelRef"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.serial_no_repair_cost_by')">
                  <InputText v-model="criteriaValue.serial_no" :placeholder="$t('report.serial_no_repair_cost_by', {pre: $t('cm.enter')})" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.risk_level')">
                <Dropdown
                  v-model="criteriaValue.risk_level"
                  :options="riskLevelOption"
                  :placeholder="$t('report.risk_level', {pre: $t('cm.selectAll'), suf: $t('cm.allResult')})"
                  :filter="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px;"
                  reset-filter-on-hide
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
              dataKey="repair_no"
              :search-function="search"
              :initial-pagination="stateDt.pagination?.value"
              :hiddenAllButton="true"
              :remote="true"
              class="my-report"
              show-row-number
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
              <!-- <Column :header="$t('report.tb.no')">
                <template #body="{ data,index }">
                  <span>{{ index+1 }}</span>
                </template>
              </Column> -->
              <Column :header="$t('report.tb.repair_no')" field="repair_no"></Column>
              <Column :header="$t('report.tb.request_date')">
                <template #body="{ data }">
                  <span v-format:date="data.request_date"></span>
                </template>
              </Column>
              <Column :header="$t('report.tb.hospital')" field="hospital_name"></Column>
              <Column :header="$t('report.department')" field="department_name"></Column>
              <Column :header="$t('report.tb.code')" field="code"></Column>
              <Column :header="$t('report.decommission_by_repair.asset_id')" field="asset_id"></Column>
              <Column :header="$t('report.decommission_by_repair.asset_name')" field="asset_name"></Column>
              <Column :header="$t('report.tb.brand_name')" field="brand_name_en"></Column>
              <Column :header="$t('report.tb.model_name_repair_cost_by_asset')" field="model_name"></Column>
              <Column :header="$t('report.tb.serial_no_repair_cost_by')" field="serial_no"></Column>
              <Column :header="$t('report.tb.risk_level')" field="risk_level"></Column>
              <Column :header="$t('report.tb.price_repair_cost_by_asset')" class="text-end" field="price">
                <template #body="{ data }">
                  <span>{{ numberWithComma(data.price) }}</span>
                </template>
              </Column>
              <Column :header="$t('report.decommission_by_repair.repair_cost')" class="text-end" field="repair_cost">
                <template #body="{ data }">
                  <span>{{ numberWithComma(data.repair_cost) }}</span>
                </template>
              </Column>
              <Column :header="$t('report.decommission_by_repair.percent_repair_cost')" class="text-end" field="percent_of_repair_cost">
                <template #body="{ data }">
                  <span>{{ (data.percent_of_repair_cost !== null) ? numberWithCommaOrNull(data.percent_of_repair_cost)+'%' : null }}</span>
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
import { ReportDecommissionByRepairCostReq } from "@/services/model/report.model";
import { numberWithComma, numberWithCommaOrNull } from "@/utils";

const device = useDevice();
const userStore = useUserStore();
const notification = useNotification();
const repairService = useRepairAssetService();
const departmentService = useDepartmentService(); 
const dataOptionService = useDataOptionService();
const router = useRouter();
const toast = toastMsg();
const stateDt = useStateDataTable("decommission-repair-cost-report");
const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<ReportDecommissionByRepairCostReq>({}); 
const brandService = useBrandService();
const modelService = useModelService();
const assetSetvice = useAssetService();

const departmentOption = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);

const riskLevelOption = ref<Option[]>([]);


const authData = parseJwt(userStore.token.value);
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
      riskLevelOptionRes,
      deptOptionRes,
      brandOptionRes, 
      modelOptionRes,
    ] = await Promise.all([
      dataOptionService.getRiskLevel(),
      departmentService.getOption(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
    ]);

    riskLevelOption.value = riskLevelOptionRes.data.data; 
    departmentOption.value = deptOptionRes.data.data;  
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;

    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria.value; 
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function validateSearch() {
  dataTableRef.value?.search({ page_index: 0 });
}

async function search(criteria: any) {
  const response = await repairService.getDecommissionByRepairCost({
    ...criteria,
    ...criteriaValue.value,
  });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
 
  return response.data;
}

function clear() {
  criteriaValue.value = {};
  dataTableRef.value?.search({ page_index: 0 });
}

async function onDownloadReport() {
  void repairService.downloadDecommissionByRepairCost({ 
    ...criteriaValue.value, 
  });
}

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
