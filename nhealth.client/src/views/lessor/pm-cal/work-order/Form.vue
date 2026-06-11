<template>
  <NHealthPage :title="$t('pm_cal.title.new_work_order')" :on-load="onLoad" >
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear" :default-collapse="false">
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
              <FormField :label="$t('report.code')">
                  <InputText v-model="criteriaValue.code" :placeholder="$t('report.code', {pre: $t('cm.enter')})" />
              </FormField>
            </div>
            <div class="col-12 col-md-4">
              <FormField :label="$t('report.department')">
                <Dropdown
                  v-model="criteriaValue.department_id"
                  :options="departmentOption"
                  :placeholder="$t('report.department', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px"
                  :showClear="true" 
                  reset-filter-on-hide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('pm_cal.registeration_date')"  path="registeration_date" >
                <Calendar 
                  v-model="criteriaValue.registeration_date"  
                  showIcon 
                  dateFormat="yy/mm/dd"
                  :placeholder="$t('pm_cal.registeration_date', { pre: $t('cm.select') })"
                />
              </FormField>
            </div>
            
            <div class="col-12 col-md-4">
              <FormField :label="$t('pm_cal.type_name')">
                <Dropdown
                  v-model="criteriaValue.asset_type_id"
                  :options="assetTypeOption"
                  option-label="name"
                  option-value="code"
                  :placeholder="$t('pm_cal.type_name', {pre: $t('cm.selectAll'), suf: $t('cm.allResult')})"
                  :filter="true"
                  ref="brandRef"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.category_name')">
                <Dropdown
                  v-model="criteriaValue.category_id"
                  :options="categoryOptionWrap"
                  :placeholder="$t('report.category_name', {pre: $t('cm.selectAll'), suf: $t('cm.allResult')})"
                  :filter="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px;"
                  reset-filter-on-hide
                />
              </FormField>
            </div>
            
            <div class="col-12 col-md-4">
              <FormField :label="$t('pm_cal.warranty_start_date')"  path="warranty_start_date" >
                <Calendar 
                  v-model="criteriaValue.warranty_start_date"  
                  showIcon 
                  dateFormat="yy/mm/dd"
                  :placeholder="$t('pm_cal.warranty_start_date', { pre: $t('cm.select') })"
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
                  :placeholder="$t('report.brand_name', {pre: $t('cm.selectAll'), suf: $t('cm.allResult')})"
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
                  :placeholder="$t('report.model_name', {pre: $t('cm.selectAll'), suf: $t('cm.allResult')})"
                  :filter="true"
                  ref="modelRef"
                />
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
            
            <div class="col-12 col-md-4">
              <FormField :label="$t('report.serial')">
                  <InputText v-model="criteriaValue.serial_no" :placeholder="$t('report.serial', {pre: $t('cm.enter')})" />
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
                    :remote="false" 
                    hidden-add-button
                    hidden-action-button 
                  >
                    <Column :header="$t('pm_cal.tb.code')" field="code" sortable></Column>
                    <Column :header="$t('pm_cal.tb.type_name')" field="asset_type_name_en"></Column>
                    <Column :header="$t('pm_cal.tb.category_name')" field="category_name_en"></Column>
                    <Column :header="$t('pm_cal.tb.brand_name')" field="brand_name_en"></Column>
                    <Column :header="$t('pm_cal.tb.model_name')" field="model_name"></Column>
                    <Column :header="$t('pm_cal.tb.serial_no')" field="serial_no"></Column>
                    <Column :header="$t('pm_cal.tb.plan_action')" field="plan_action" sortable>
                      <template #body="{ data }">
                        <span >{{data.plan_action?.toUpperCase()}}</span>
                      </template>                    
                    </Column>
                    <Column :header="$t('pm_cal.tb.plan_type')" field="plan_type" sortable>
                      <template #body="{ data }">
                        <span >{{snakeCaseToCapitalCase(data.plan_type)}}</span>
                      </template>   
                    </Column> 
                    <Column field="frequency" header-class="text-center" body-class="text-end pe-4" body-style="padding-right: 1.8rem !important" sortable>
                      <template #header>
                        <span >{{$t('pm_cal.tb.frequency')}}</span>
                      </template>                    
                    </Column>
                    <Column  field="start_plan_date" :header="$t('pm_cal.tb.plan_date')" sortable>
                      <template #body="{ data }">
                        <span >{{!!data.start_plan_date ? moment(data.start_plan_date).format("MM/YYYY") : ''}}</span>
                      </template>
                    </Column>  
                    <Column :header="$t('pm_cal.tb.department')" field="department_name"></Column> 

                    <template #header-right >
                      <Button
                        icon="pi pi-file-excel"
                        severity="secondary"
                        outlined
                        size="small"
                        :label="$t('general.download_report')"
                        @click.prevent="exportData" 
                        :disabled="!hasData"
                      />
                      <Button
                        icon="pi pi-plus"
                        size="small"
                        :label="$t('pm_cal.submit')"
                        @click.prevent="onSubmit" 
                        :disabled="!hasData"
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
    <div class="row pt-4">
      <div class="col d-flex justify-content-end gap-3">
        <Button severity="secondary" outlined :label="$t('general.back')" @click.prevent="back" />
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
import { PmCalPlanForWorkOrderReq, PmCalWorkOrderReq, PmCalWorkOrderRes } from "@/services/model/pm-cal.model";
import moment from "moment";
import { Option } from "@/services/model/common.model";
import { useDepartmentService } from "@/services/department.service";
import { useDataOptionService } from "@/services/data-options.service";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useAssetService } from "@/services/asset.service"; 

import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { useRouter } from "vue-router";
import { toastMsg, snakeCaseToCapitalCase } from "@/utils";

const notification = useNotification(); 
const router = useRouter();
const toast = toastMsg();

const criteriaValue = ref<PmCalPlanForWorkOrderReq>({});
const stateDt = useStateDataTable("pm-cal-work-order-create");

const hasData = ref<Boolean>(false)
const pmcalPlanService = usePmCalAssetService();
const dataTableRef = ref<typeof MyDataTable | null>(null);

const departmentService = useDepartmentService();
const dataOptionService = useDataOptionService();

const departmentOption = ref<Option[]>([]);
const brandService = useBrandService();
const modelService = useModelService();
const assetSetvice = useAssetService();

const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const assetTypeOption = ref<Option[]>([]);
const categoryOption = ref<Option[]>([]);

const reportReapirStatusOption = ref<Option[]>([]);
const riskLevelOption = ref<Option[]>([]);
const repairResultOption = ref<Option[]>([]);
const repairUrgentOption = ref<Option[]>([]);
const formRules = computed<ValidationArgs>(() => ({
  year: { required }
}));

const v$ = useVuelidate(formRules, criteriaValue, { $autoDirty: true, $lazy: true });

const categoryOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.asset_type_id != undefined) {
    return categoryOption.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
  } else {
    return categoryOption.value;
  }
});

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
      assetTypeOptionRes,
    ] = await Promise.all([
      dataOptionService.getReportRepairStatus(), 
      dataOptionService.getRepairResultStatus(),
      dataOptionService.getUrgentStatus(),
      dataOptionService.getRiskLevel(),

      departmentService.getOption(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
      assetSetvice.getAssetCategoryOption(),
      assetSetvice.getAssetTypeOption(),
    ]);
    reportReapirStatusOption.value = reportRepairStatusRes.data.data;
    repairResultOption.value = repairResultStatusRes.data.data;
    repairUrgentOption.value = urgentStatusRes.data.data;
    riskLevelOption.value = riskLevelRes.data.data;

    departmentOption.value = deptOptionRes.data.data;  
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
    categoryOption.value = categoryOptionRes.data.data;
    assetTypeOption.value = assetTypeOptionRes.data.data;

    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria?.value;
      criteriaValue.value.year = !!criteriaValue.value.year ? new Date(String(criteriaValue.value.year)) : new Date();
      criteriaValue.value.registeration_date = !!criteriaValue.value.registeration_date ? new Date(criteriaValue.value.registeration_date) : null;
      criteriaValue.value.warranty_start_date = !!criteriaValue.value.warranty_start_date ? new Date(criteriaValue.value.warranty_start_date) : null;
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

  const response = await pmcalPlanService.getPmCalPlanForWorkOrder({ 
    ...criteria, 
    ...criteriaValue.value,
    year: (!!criteriaValue.value?.year && Number(moment(criteriaValue.value.year).format("YYYY"))) || (new Date().getFullYear()),
  });

  stateDt!.updateLastSearch(criteria, criteriaValue.value);
  const { data:source} =  response.data as any;
  hasData.value = source.length > 0;

  // console.log( hasData.value, response.data.data, source );
  return response.data;
}

function clear() {
  criteriaValue.value = {year: new Date()};
  hasData.value = false;
  dataTableRef.value?.search({ page_index: 0 });
}

async function exportData() {
  void pmcalPlanService.exportPmCalPlanForWorkOrder({  
    ...criteriaValue.value,
    year: (!!criteriaValue.value?.year && Number(moment(criteriaValue.value.year).format("YYYY"))) || (new Date().getFullYear()),
  });
}

async function onSubmit(){
  const searchValid = await v$.value.$validate();
  if (!searchValid) {
    const msg = "Please fill the data required";
    // toast.warning(msg);
    throw new Error(msg);
  }
  const result = await notification.confirm("Want to submit it?");
  if (result.isConfirmed) {
    pmcalPlanService.submitPmCalPlanForWorkOrder({  
      ...criteriaValue.value,
      year: (!!criteriaValue.value?.year && Number(moment(criteriaValue.value.year).format("YYYY"))) || (new Date().getFullYear()),
    }).then( ()=>{
      toast.success("Submit PM/CAL Plan Success");
      back();
    }).catch( err => {
      console.log( err );
      toast.success("Submit PM/CAL Plan Error");
    });
  }
} 

async function back(){
  void router.push({ name: "lessor-pm-cal-work-order" });
}

</script>

<style scoped></style>
