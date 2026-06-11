<template>
  <NHealthPage :title="$t('report.annualMaintenanceScheduleNew')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
          <div class="row">
            <div class="col-12 col-md-4">
              <FormField :label="$t('pm_cal.process_year')"  path="year" :vee-validate="v$">
                <Calendar 
                  v-model="criteriaValue.year" 
                  view="year" 
                  showIcon 
                  dateFormat="yy"  
                  :placeholder="$t('pm_cal.process_year', { pre: $t('cm.select') })"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.code')">
                <InputText v-model="criteriaValue.code" :placeholder="`${$t('general.input')} ${$t('asset.code')}`" />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.asset_id')">
                <InputText v-model="criteriaValue.asset_id" :placeholder="`${$t('general.input')} ${$t('asset.asset_id')}`" />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.asset_name')">
                <InputText v-model="criteriaValue.asset_name" :placeholder="`${$t('general.input')} ${$t('asset.asset_name')}`" />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('asset.serial_no')">
                <InputText v-model="criteriaValue.serial_no" :placeholder="`${$t('general.input')} ${$t('asset.serial_no')}`" />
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
                  style="height: 40px"
                  reset-filter-on-hide
                />
              </FormField>
            </div> 

            <div class="col-12 col-md-4">
              <div class="row">
                <div class="col-12 col-md-12">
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
                <div class="col-12 col-md-12">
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
              </div> 
            </div> 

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
                      :filter="true"
                      style="height: 40px"
                      show-clear
                      reset-filter-on-hide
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
                      :filter="true"
                      reset-filter-on-hide
                    />
                  </FormField>
                </div>
              </div>
            </div>  
            
            <div class="col-12 col-md-4">
              <!-- vendor for pm and cal -->
              <div class="row">
                <div class="col-12 col-md-12">
                  <FormField :label="$t('pm_cal.vendor')">
                    <Dropdown
                      v-model="criteriaValue.vendor_id"
                      :options="vendorOption"
                      :placeholder="$t('pm_cal.vendor', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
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
                  <FormField :label="$t('pm_cal.grouping')">
                    <Dropdown
                      v-model="criteriaValue.grouping"
                      :options="groupingOption"
                      :placeholder="$t('pm_cal.grouping', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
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

            <div class="col-12 col-md-4">
              <FormField :label="$t('pm_cal.plan_type')">
                <Dropdown
                  v-model="criteriaValue.plan_type"
                  :options="pmcalTypeOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="`${$t('general.choose')} ${$t('pm_cal.plan_type')}`"
                  :filter="true"
                  :showClear="true"
                  style="height: 40px"
                  reset-filter-on-hide
                />
              </FormField>
            </div>            
            <div class="col-12 col-md-4">
              <FormField :label="$t('pm_cal.plan_action')">
                <Dropdown
                  v-model="criteriaValue.plan_action"
                  :options="pmcalActionOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="`${$t('general.choose')} ${$t('pm_cal.plan_action')}`"
                  :filter="true"
                  :showClear="true"
                  style="height: 40px"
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
            <div class="container-xl container-fluid">
              <div class="row">
                <div class="col">
                  <MyDataTable
                    ref="dataTableRef"
                    :search-function="search"
                    :initial-pagination="stateDt.pagination?.value" 
                    hidden-add-button
                    hidden-action-button
                    data-key=""
                    show-header-group
                  > 
                    <template #my-column-header>
                      <Row>
                        <Column :header="$t('report.tb.asset_id')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('report.tb.code')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('report.tb.status')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('report.tb.category_name')" :rowspan="2" headerClass="align-bottom" ></Column>          
                        <Column :header="$t('report.pmcal_report_tb.category_name_th')" :rowspan="2" headerClass="align-bottom" ></Column>            
                        <Column :header="$t('report.tb.asset_name')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('report.tb.brand_name')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('report.tb.model_name')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('pm_cal.tb.serial_no')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('pm_cal.tb.customer')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('pm_cal.tb.department')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('report.tb.risk_level')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('pm_cal.tb.plan_action')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('pm_cal.tb.plan_type')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('pm_cal.tb.grouping')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('pm_cal.tb.team_name')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('pm_cal.tb.vendor_name')" :rowspan="2" headerClass="align-bottom" ></Column>
                        <Column :header="$t('pm_cal.tb.frequency')" :rowspan="2" headerClass="align-bottom text-end border-end pe-4" headerStyle="padding-end: 1rem !important;"></Column>
                        <Column :header="yearSelectNumber()" :colspan="12" headerClass="text-center border-end  my-maintenance-header" ></Column>
                        <Column :header="yearSelectNumber() + 1"  :colspan="12" headerClass="text-center  my-maintenance-header" ></Column>
                      </Row> 
                      <Row>
                        <template v-for="(index) of [...Array(24).keys()]">
                          <Column 
                            :header="$t(`report.tb.${getShortMonth(index % 12).toLowerCase()}`)" 
                            headerClass="align-bottom" 
                            headerStyle="min-width: 40px; max-width: 40px;"
                          ></Column> 
                        </template> 
                      </Row>
                    </template>

                    <Column field="asset_id"></Column>
                    <Column field="code"></Column>
                    <Column field="asset_status">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ data.asset_status }}</span>
                      </template>                    
                    </Column>
                    <Column field="category_name_en"></Column>
                    <Column field="category_name_th"></Column>
                    <Column field="asset_name"></Column>
                    <Column field="brand_name_en"></Column>
                    <Column field="model_name"></Column>
                    <Column field="serial_no"></Column>

                    <Column field="hospital_name"></Column>
                    <Column field="department_name"></Column>
                    <Column field="risk_level">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ data.risk_level }}</span>
                      </template>                    
                    </Column>
                    <Column field="plan_action">
                      <template #body="{ data }">
                        <span class="text-uppercase">{{ data.plan_action }}</span>
                      </template>                    
                    </Column>
                    <Column field="plan_type">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ data.plan_type }}</span>
                      </template>         
                    </Column>
                    <Column field="grouping">
                      <template #body="{ data }">
                        <span>{{ snakeCaseToCapitalCase(data.grouping) }}</span>
                      </template>         
                    </Column>
                    <Column field="team_name"></Column>
                    <Column field="vendor_name"></Column>
                    <Column field="frequency" style="text-align: end; padding-right: 1rem !important;"></Column>

                    <template v-for="(index) of [...Array(12).keys()]">
                      <Column :field="`${getShortMonth(index).toLowerCase()}_current`" style="padding: 0px !important;">
                        <template #body="{ data, field }">
                          <span class="w-100 d-flex h-100" :style="{ backgroundColor: '#D9EBE9' }" v-if="data.plan_action === 'pm' && Number(data[field]) === 1 ">&nbsp;</span>
                          <span class="w-100 d-flex h-100" :style="{ backgroundColor: '#7CB6B5' }" v-if="data.plan_action === 'cal' && Number(data[field]) === 1 ">&nbsp;</span>
                        </template>                     
                      </Column>
                    </template>

                    <template v-for="(index) of [...Array(12).keys()]">
                      <Column :field="`${getShortMonth(index).toLowerCase()}_next`" style="padding: 0px !important;">
                        <template #body="{ data, field }">
                          <span class="w-100 d-flex h-100" :style="{ backgroundColor: '#D9EBE9' }" v-if="data.plan_action === 'pm' && Number(data[field]) === 1 ">&nbsp;</span>
                          <span class="w-100 d-flex h-100" :style="{ backgroundColor: '#7CB6B5' }" v-if="data.plan_action === 'cal' && Number(data[field]) === 1 ">&nbsp;</span>
                        </template>                     
                      </Column>
                    </template>

                    <template #header-right >
                      <Button
                        icon="pi pi-file-excel"
                        severity="secondary"
                        outlined
                        size="small"
                        :label="$t('general.download_report')"
                        @click.prevent="exportData" 
                      /> 
                    </template>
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
 
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { computed, ref } from "vue";
import { usePmCalAssetService } from "@/services/pm-cal.service";
import { PmCalWorkOrderReq, PmCalWorkOrderRes } from "@/services/model/pm-cal.model";
import moment from "moment";
import { Option } from "@/services/model/common.model";
import {  numberWithComma, snakeCaseToCapitalCase, getShortMonth } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { useRouter } from "vue-router";
import { encode } from "js-base64";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useDepartmentService } from "@/services/department.service";
import { useSubDepartmentService } from "@/services/sub-department.service";
import { useDataOptionService } from "@/services/data-options.service";

const notification = useNotification(); 
const router = useRouter();

const criteriaValue = ref<PmCalWorkOrderReq>({
  year: new Date()
});
const stateDt = useStateDataTable("pm-cal-annual-maintenance-schedule-new");
 
const pmcalPlanService = usePmCalAssetService();
const dataTableRef = ref<typeof MyDataTable | null>(null);

const dataOptionService = useDataOptionService();
const brandService = useBrandService();
const modelService = useModelService();
const departmentService = useDepartmentService();
const subDepartmentService = useSubDepartmentService();


const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const pmcalTypeOption = ref<Option[]>([]);
const pmcalActionOption = ref<Option[]>([]);

const departmentOption = ref<Option[]>([]); 
const subDepartmentOption = ref<Option[]>([]); 
const vendorOption = ref<Option[]>([]);
const groupingOption = ref<Option[]>([]);
const riskLevelOption = ref<Option[]>([]);

const formRules = computed<ValidationArgs>(() => ({
  year: { required }
}));

const v$ = useVuelidate(formRules, criteriaValue, { $autoDirty: true, $lazy: true });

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
    const [
      brandOptionRes, 
      modelOptionRes, 
      pmCalTypeOptionRes, 
      riskLevelOptionRes,
      departmentOptionRes,
      subDepartmentOptionRes,
      vendorOptionRes,
      assetPmCalGroupingRes,
      assetPmCalActionsRes
    ] = await Promise.all([
      brandService.getBrandOption(),
      modelService.getModelOption(),
      dataOptionService.getPmCalType(),
      dataOptionService.getRiskLevel(),
      departmentService.getOption(),
      subDepartmentService.getOption(),
      dataOptionService.getVendor(),
      dataOptionService.getAssetPmCalGrouping(),      
      dataOptionService.getPmCalAction()
    ]);
 
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
    pmcalTypeOption.value = pmCalTypeOptionRes.data.data;
    riskLevelOption.value = riskLevelOptionRes.data.data;
    departmentOption.value = departmentOptionRes.data.data;
    subDepartmentOption.value = subDepartmentOptionRes.data.data;
    vendorOption.value = vendorOptionRes.data.data;
    groupingOption.value = assetPmCalGroupingRes.data.data;
    pmcalActionOption.value = ( assetPmCalActionsRes.data.data || [] ).filter( f => f.code != "all");

    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria?.value;
      criteriaValue.value.year = !!criteriaValue.value.year ? new Date(String(criteriaValue.value.year)) : new Date();
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function search(criteria: any) {
  const searchValid = await v$.value.$validate();
  if (!searchValid) {
    const msg = "Please fill the data required";
    // toast.warning(msg);
    throw new Error(msg);
  }

  const response = await pmcalPlanService.getPmCalPlanAnnualMaintenanceList({ 
    ...criteria, 
    ...criteriaValue.value,
    year: (!!criteriaValue.value?.year && Number(moment(criteriaValue.value.year).format("YYYY"))) || (new Date().getFullYear()),
  });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
//  console.log( response.data.data);
  return response.data;
}

function clear() {
  criteriaValue.value = {year: new Date()};
  dataTableRef.value?.search({ page_index: 0 });
}

async function exportData() {
  void pmcalPlanService.exportPmCalPlanAnnualMaintenance({  
    ...criteriaValue.value,
    year: (!!criteriaValue.value?.year && Number(moment(criteriaValue.value.year).format("YYYY"))) || (new Date().getFullYear()),
  });
}

function yearSelectNumber(){
  return Number(moment(criteriaValue.value.year).format("YYYY")) || (new Date().getFullYear())
}
 
</script>

<style lang="scss">
  .my-maintenance-header{
    position: relative;
  }
  .my-maintenance-header::after {
    content: " ";
    position: absolute;
    border-bottom: 1px solid #dee2e6;
    bottom: -1px;
    left: 0;
    width: 100%;
  }
  .my-maintenance-header::before {
    content: " ";
    position: absolute;
    border-right: 1px solid #dee2e6;
    top: 0px;
    right: -1px;
    height: 100%;
  }
</style>
