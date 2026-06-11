<template>
  <NHealthPage :title="$t('pm-cal.management')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
          <div class="row">
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.code')">
                <InputText v-model="criteriaValue.code" :placeholder="`${$t('general.input')} ${$t('asset.code')}`" />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.asset_type')">
                <Dropdown
                  v-model="criteriaValue.asset_type_id"
                  :options="assetTypeOptions"
                  optionValue="code"
                  optionLabel="name"
                  :placeholder="`${$t('general.choose')} ${$t('asset.asset_type')}`"
                  :filter="true"
                  style="height: 40px"
                  show-clear
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.category')">
                <Dropdown
                  v-model="criteriaValue.category_id"
                  :options="categoryOptionWrap"
                  optionValue="code"
                  optionLabel="name"
                  :placeholder="`${$t('general.choose')} ${$t('asset.category')}`"
                  :filter="true"
                  style="height: 40px"
                  show-clear
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.asset_id')">
                <InputText v-model="criteriaValue.asset_id" :placeholder="`${$t('general.input')} ${$t('asset.asset_id')}`" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.brand')">
                <Dropdown
                  v-model="criteriaValue.brand_id"
                  :options="brandOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="`${$t('general.choose')} ${$t('asset.brand')}`"
                  :filter="true"
                  style="height: 40px"
                  show-clear
                  reset-filter-on-hide
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.model')">
                <Dropdown
                  v-model="criteriaValue.model_id"
                  :options="modelOptionWrap"
                  option-label="name"
                  option-value="code"
                  :placeholder="`${$t('general.choose')} ${$t('asset.model')}`"
                  :filter="true"
                  style="height: 40px"
                  show-clear
                  reset-filter-on-hide
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.serial_no')">
                <InputText v-model="criteriaValue.serial_no" :placeholder="`${$t('general.input')} ${$t('asset.serial_no')}`" />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('general.year')">
                <Calendar v-model="criteriaValue.year" view="year" showIcon dateFormat="yy" :placeholder="`${$t('general.choose')}`" />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('general.month')">
                <Calendar v-model="criteriaValue.month" view="month" showIcon dateFormat="M" :placeholder="`${$t('general.choose')}`" />
              </FormField>
            </div>
            
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.risk_level')">
                <Dropdown
                  v-model="criteriaValue.risk_level"
                  :options="riskLevelOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="`${$t('general.choose')} ${$t('asset.risk_level')}`"
                  :filter="true"
                  :showClear="true"
                  reset-filter-on-hide
                />
              </FormField>
            </div> 
            <div class="col-12 col-md-4">
              <FormField :label="$t('action_cal_type')">
                <Dropdown
                  v-model="criteriaValue.cal_plan_type"
                  :options="pmcalTypeOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="`${$t('general.choose')} ${$t('action_cal_type')}`"
                  :filter="true"
                  :showClear="true"
                  reset-filter-on-hide
                />
              </FormField>
            </div>            
            <div class="col-12 col-md-4">
              <FormField :label="$t('action_pm_type')">
                <Dropdown
                  v-model="criteriaValue.pm_plan_type"
                  :options="pmcalTypeOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="`${$t('general.choose')} ${$t('action_pm_type')}`"
                  :filter="true"
                  :showClear="true"
                  reset-filter-on-hide
                />
              </FormField>
            </div>
            <!-- add new component for criteria -->
            <div class="col-12 col-md-4">
              <!-- department and sub department -->
              <div class="row">
                <div class="col-12 col-md-12">
                  <FormField :label="$t('asset.department')" path="department_id" >
                    <Dropdown
                      v-model="criteriaValue.department_id"
                      optionLabel="name"
                      optionValue="code"
                      :options="departmentOption"
                      :placeholder="`${$t('general.choose')} ${$t('asset.department')}`"
                      style="height: 40px"
                      show-clear
                    />
                  </FormField>
                </div>
                <div class="col-12 col-md-12">
                  <FormField :label="$t('asset.sub_department')" path="sub_department_id" >
                    <Dropdown
                      v-model="criteriaValue.sub_department_id"
                      optionLabel="name"
                      optionValue="code"
                      :options="subDepartmentOptionWrap"
                      :placeholder="`${$t('general.choose')} ${$t('asset.sub_department')}`"
                      style="height: 40px"
                      show-clear
                    />
                  </FormField>
                </div>
              </div>
            </div>
            <div class="col-12 col-md-4">
              <!-- vendor for pm and cal -->
              <div class="row">
                <div class="col-12 col-md-12">
                  <FormField :label="$t('pm_cal.pm_vendor')">
                    <Dropdown
                      v-model="criteriaValue.vendor_pm"
                      :options="vendorOption"
                      :placeholder="$t('pm_cal.pm_vendor', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                      :filter="true"
                      :showClear="true" 
                      option-label="name"
                      option-value="name"
                      style="height: 40px"
                      reset-filter-on-hide
                    />
                  </FormField>
                </div>
                <div class="col-12 col-md-12">
                  <FormField :label="$t('pm_cal.cal_vendor')">
                    <Dropdown
                      v-model="criteriaValue.vendor_cal"
                      :options="vendorOption"
                      :placeholder="$t('pm_cal.cal_vendor', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                      :filter="true"
                      :showClear="true" 
                      option-label="name"
                      option-value="name"
                      style="height: 40px"
                      reset-filter-on-hide
                    />
                  </FormField>
                </div>


                
              </div>
            </div>
            <div class="col-12 col-md-4">
              <!-- grouping for pm and cal -->
              <div class="row">
                <div class="col-12 col-md-12">
                  <FormField :label="$t('pm_cal.pm_grouping')">
                    <Dropdown
                      v-model="criteriaValue.pm_grouping"
                      :options="groupingOption"
                      :placeholder="$t('pm_cal.pm_grouping', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                      :filter="true"
                      :showClear="true" 
                      option-label="name"
                      option-value="code"
                      style="height: 40px"
                      reset-filter-on-hide
                    />
                  </FormField>
                </div>
                <div class="col-12 col-md-12">
                  <FormField :label="$t('pm_cal.cal_grouping')">
                    <Dropdown
                      v-model="criteriaValue.cal_grouping"
                      :options="groupingOption"
                      :placeholder="$t('pm_cal.cal_grouping', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                      :filter="true"
                      :showClear="true" 
                      option-label="name"
                      option-value="code"
                      style="height: 40px"
                      reset-filter-on-hide
                    />
                  </FormField>
                </div>
              </div>
            </div>
            <!-- end add component -->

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
                    :hiddenExportButton="false"
                    :hidden-add-button="true"
                    :hidden-edit-button="true"
                    :hidden-view-button="true"
                    :hidden-delete-button="true"
                    @on:export="onDownloadReport"
                    data-key="asset_uuid"
                  >
                    <Column :header="$t('general.action')" class="text-center">
                      <template #body="{ data }">
                        <Button :label="'Setup'" severity="secondary" outlined @click="onEdit(data)" style="width:80px;">
                          <template #default>
                            <div class="d-flex align-items-center gap-2">
                              <span class="material-symbols-outlined" style="font-size: 12px;" >edit </span>
                              <span class="p-button-label" data-pc-section="label">Setup</span>
                            </div>
                          </template>
                        </Button>
                      </template>
                    </Column>
                    <Column :header="$t('asset.code')" field="code"></Column>
                    <Column :header="$t('asset.asset_id')" field="asset_id"></Column>
                    <Column :header="$t('asset.category')" field="category_name"></Column>
                    <Column :header="$t('asset.brand')" field="brand_name"></Column>
                    <Column :header="$t('asset.model')" field="model_name"></Column>
                    <Column :header="`${$t('asset.pm.action')}`" field="pm_action"></Column>
                    <Column :header="`${$t('asset.pm.type')}`" field="pm_type">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ data.pm_type }}</span>
                      </template>
                    </Column>
                    <Column :header="`${$t('pm-cal.cal_frequency')} (${$t('general.month')})`" field="pm_period"></Column>
                    <Column :header="$t('asset.pm.plan_date_month_year')">
                      <template #body="{ data }">
                        <span v-format:date="data.last_plan_pm_date"></span>
                        <span v-if="data.month != null">{{ formatMonth(data.month) }}/{{ data.year }}</span>
                      </template>
                    </Column>

                    <Column :header="`${$t('asset.pm.action')}`" field="cal_action"></Column>
                    <Column :header="`${$t('asset.cal.type')}`" field="cal_type">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ data.cal_type }}</span>
                      </template>
                    </Column>
                    <Column :header="`${$t('pm-cal.cal_frequency')} (${$t('general.month')})`" field="cal_period"></Column>
                    <Column :header="$t('asset.pm.plan_date_month_year')">
                      <template #body="{ data }">
                        <span v-format:date="data.last_plan_cal_date"></span>
                      </template>
                    </Column>
                    <Column :header="$t('asset.department')" field="department_name"></Column>
                    <Column :header="$t('asset.sub_department')" field="sub_department_name"></Column>
                    <Column :header="$t('pm_cal.tb.pm_vendor')" field="vendor_pm"></Column>
                    <Column :header="$t('pm_cal.tb.cal_vendor')" field="vendor_cal"></Column>
                    <Column :header="$t('pm_cal.tb.pm_grouping')" field="pm_grouping">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ snakeCaseToCapitalCase(data?.pm_grouping || "") }}</span>
                      </template>
                    </Column>
                    <Column :header="$t('pm_cal.tb.cal_grouping')" field="cal_grouping">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ snakeCaseToCapitalCase(data?.cal_grouping || "") }}</span>
                      </template>
                    </Column> 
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
import { useAssetService } from "@/services/asset.service";
import { Option } from "@/services/model/common.model";
import { PmCalPlanSearchCriteria, PmCalPlanRes } from "@/services/model/pm-cal.model";
import { usePmCalAssetService } from "@/services/pm-cal.service";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { toastMsg, snakeCaseToCapitalCase } from "@/utils";
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useDepartmentService } from "@/services/department.service";
import { useSubDepartmentService } from "@/services/sub-department.service";

import { useDataOptionService } from "@/services/data-options.service";
import moment from "moment";

const dataOptionService = useDataOptionService();
const notification = useNotification();
const assetService = useAssetService();
const pmcalService = usePmCalAssetService();
const router = useRouter();
const toast = toastMsg();
const stateDt = useStateDataTable("pm-cal-list");
const brandService = useBrandService();
const modelService = useModelService();
const departmentService = useDepartmentService();
const subDepartmentService = useSubDepartmentService();

const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<PmCalPlanSearchCriteria>({});

const assetTypeOptions = ref<Option[]>([]);
const categoryOptions = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const pmcalTypeOption = ref<Option[]>([]);

const departmentOption = ref<Option[]>([]); 
const subDepartmentOption = ref<Option[]>([]); 
const vendorOption = ref<Option[]>([]);
const groupingOption = ref<Option[]>([]);
const riskLevelOption = ref<Option[]>([]);

const pmcalActionOption = [
  { code: "cal", name: "CAL" },
  { code: "pm", name: "PM" },
];

const categoryOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.asset_type_id != undefined) {
    return categoryOptions.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
  } else {
    return categoryOptions.value;
  }
});

const modelOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.brand_id != undefined) {
    return modelOption.value.filter((option) => option.key === criteriaValue.value.brand_id);
  } else {
    return modelOption.value;
  }
});

const subDepartmentOptionWrap = computed(() => {
  const filters = subDepartmentOption.value.filter((option) => option.key === criteriaValue.value.department_id);
  if (filters.length === 1) {
    criteriaValue.value.sub_department_id = parseInt(String(filters[0].code!));
  }
  return filters;
});

async function onLoad() {
  try {
    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria.value;
      criteriaValue.value.year = !!criteriaValue.value.year ? new Date(String(criteriaValue.value.year)) : null;
    }
    const assetTypeOptionRes = await assetService.getAssetTypeOption();
    assetTypeOptions.value = assetTypeOptionRes.data.data;

    const [
      assetTypeRes, 
      categoryRes, 
      brandOptionRes, 
      modelOptionRes, 
      pmCalTypeOptionRes, 
      riskLevelOptionRes,
      departmentOptionRes,
      subDepartmentOptionRes,
      vendorOptionRes,
      assetPmCalGroupingRes,
    ] = await Promise.all([
      assetService.getAssetTypeOption(),
      assetService.getAssetCategoryOption(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
      dataOptionService.getPmCalType(),
      dataOptionService.getRiskLevel(),
      departmentService.getOption(),
      subDepartmentService.getOption(),
      dataOptionService.getVendor(),
      dataOptionService.getAssetPmCalGrouping(),      
    ]);

    assetTypeOptions.value = assetTypeRes.data.data;
    categoryOptions.value = categoryRes.data.data;
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
    pmcalTypeOption.value = pmCalTypeOptionRes.data.data;
    riskLevelOption.value = riskLevelOptionRes.data.data;
    departmentOption.value = departmentOptionRes.data.data;
    subDepartmentOption.value = subDepartmentOptionRes.data.data;
    vendorOption.value = vendorOptionRes.data.data;
    groupingOption.value = assetPmCalGroupingRes.data.data;
  } catch (err) {
    notification.error({ error: err });
  }
}

async function search(criteria: any) {
  //criteriaValue.value.year = parseInt(criteriaValue.value.year);

  const response = await pmcalService.getPmCalPlanList({
    ...criteria,
    ...criteriaValue.value,
    year: (!!criteriaValue.value?.year && moment(criteriaValue.value.year).format("YYYY")) || null,
    month: (!!criteriaValue.value?.month && moment(criteriaValue.value.month).format("MM")) || null,
  });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
  return response.data;
}

function clear() {
  criteriaValue.value = {};
  dataTableRef.value?.search({ page_index: 0 });
}

function onEdit(row: PmCalPlanRes) {
  void router.push({ name: "lessor-pm-cal-plan-form", params: { mode: "update", id: row.asset_uuid } });
}

// async function onDelete(row: GetProductListRes) {
//   try {
//     const result = await notification.deleteConfirm();
//     if (result.isConfirmed) {
//       await productService.deleteById(row.uuid!);
//       dataTableRef.value?.search();
//       toast.success("Delete complete");
//     }
//   } catch (err) {
//     notification.error({ error: err });
//   }
// }
function formatMonth(month:number) {
  return month < 10 ? `0${month}` : month;
}
async function onDownloadReport() {
  void pmcalService.downloadPmCalPlanReport({
    ...criteriaValue.value,
    year: (!!criteriaValue.value?.year && moment(criteriaValue.value.year).format("YYYY")) || null,
  });
}
</script>

<style scoped></style>
