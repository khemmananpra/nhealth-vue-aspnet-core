<template>
  <NHealthPage :title="$t('pm_cal.title.work_order_management')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
          <div class="row">
          <!-- PM/CAL Plan -->
            <div class="col-12 col-md-4">
              <FormField :label="$t('pm_cal.plan_year')"  path="plan_year" >
                <Calendar 
                  v-model="criteriaValue.plan_year" 
                  view="year" 
                  showIcon 
                  dateFormat="yy"  
                  :placeholder="$t('pm_cal.plan_year', { pre: $t('cm.select') })"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('pm_cal.year')"  path="year" >
                <Calendar 
                  v-model="criteriaValue.year" 
                  view="year" 
                  showIcon 
                  dateFormat="yy"  
                  :placeholder="$t('pm_cal.year', { pre: $t('cm.select') })"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('pm_cal.month')"  path="month" >
                <Calendar 
                  v-model="criteriaValue.month" 
                  view="month" 
                  showIcon 
                  dateFormat="M"  
                  :placeholder="$t('pm_cal.month', { pre: $t('cm.select') })"
                />
              </FormField>
            </div> 
          <!-- PM/CAL Plan -->

          <!-- Asset Detail -->
            <div class="col-12 col-md-4">
              <FormField :label="$t('report.code')">
                  <InputText v-model="criteriaValue.code" :placeholder="$t('report.code', {pre: $t('cm.enter')})" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.serial')">
                  <InputText v-model="criteriaValue.serial_no" :placeholder="$t('report.serial', {pre: $t('cm.enter')})" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.asset_id')">
                  <InputText v-model="criteriaValue.asset_id" :placeholder="$t('report.asset_id', {pre: $t('cm.enter')})" />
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
                  style="height: 40px;"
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
                  :showClear="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px;"
                  reset-filter-on-hide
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
                  :showClear="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px;"
                  reset-filter-on-hide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.brand_name')">
                <Dropdown
                  v-model="criteriaValue.brand_id"
                  :options="brandOption"
                  :filter="true"
                  :showClear="true"
                  :placeholder="$t('report.brand_name', {pre: $t('cm.selectAll'), suf: $t('cm.allResult')})"
                  option-label="name"
                  option-value="code"
                  style="height: 40px;"
                  ref="brandRef"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.model_name')">
                <Dropdown
                  v-model="criteriaValue.model_id"
                  :options="modelOptionWrap"
                  :placeholder="$t('report.model_name', {pre: $t('cm.selectAll'), suf: $t('cm.allResult')})"
                  :filter="true"
                  :showClear="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px;"
                  ref="modelRef"
                />
              </FormField>
            </div> 

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.department')">
                <Dropdown
                  v-model="criteriaValue.department_id"
                  :options="departmentOption"
                  :placeholder="$t('report.department', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  :showClear="true" 
                  option-label="name"
                  option-value="code"
                  style="height: 40px;"
                  reset-filter-on-hide
                />
              </FormField>
            </div>
          <!-- Asset Detail -->

          <!-- PM/CAL Team and Vendor -->

            <div class="col-12 col-md-4">
              <FormField :label="$t('pm_cal.team')">
                <Dropdown
                  v-model="criteriaValue.team_id"
                  :options="teamOption"
                  :placeholder="$t('pm_cal.team', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  :showClear="true" 
                  option-label="name"
                  option-value="code"
                  style="height: 40px"
                  reset-filter-on-hide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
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

            <div class="col-12 col-md-4">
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

          <!-- PM/CAL Team and Vendor -->

          <!-- Result and Status -->

            <div class="col-12 col-md-4">
              <FormField :label="$t('pm_cal.work_order_result')">
                <Dropdown
                  v-model="criteriaValue.pm_cal_result"
                  :options="workOrderResultOption"
                  :placeholder="$t('pm_cal.work_order_result', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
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
              <FormField :label="$t('pm_cal.work_order_status')">
                <Dropdown
                  v-model="criteriaValue.work_order_status"
                  :options="workOrderStatusOption"
                  :placeholder="$t('pm_cal.work_order_status', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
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
              <FormField :label="$t('pm_cal.plan_type')">
                <Dropdown
                  v-model="criteriaValue.plan_type"
                  :options="planTypeOption"
                  :placeholder="$t('pm_cal.plan_type', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px"
                  :showClear="true" 
                  reset-filter-on-hide
                />
              </FormField>
            </div>

          <!-- Result and Status -->            

          <!-- Work Order Detail -->     
            
            <div class="col-12 col-md-4">
              <FormField :label="$t('pm_cal.document')">
                <Dropdown
                  v-model="criteriaValue.document"
                  :options="hasDocumentOption"
                  :placeholder="$t('pm_cal.document', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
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
              <FormField :label="$t('report.work_order')">
                  <InputText v-model="criteriaValue.work_order_no" :placeholder="$t('report.work_order', {pre: $t('cm.enter')})" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('pm_cal.plan_action')">
                <Dropdown
                  v-model="criteriaValue.plan_action"
                  :options="actionPmCalOption"
                  :placeholder="$t('pm_cal.plan_action', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                  :filter="true"
                  option-label="name"
                  option-value="code"
                  style="height: 40px"
                  :showClear="true" 
                  reset-filter-on-hide
                />
              </FormField>
            </div>
          <!-- Work Order Detail -->            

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
                  >
                    <Column :header="$t('general.action')" frozen>
                      <template #body="{ data }"> 
                        <div class="d-flex gap-2">
                          <Button size="small" icon="pi pi-pencil" outlined severity="secondary" @click="onProcess(data)" />
                          <Button size="small" icon="pi pi-trash" outlined severity="danger" @click="onDelete(data)" :disabled="APPROVE_PROCESS.includes( String(data.status))" />
                        </div>
                      </template>
                    </Column> 
                    <Column :header="$t('pm_cal.tb.work_order')" field="work_order_no"  sortable></Column>
                    <Column :header="$t('pm_cal.tb.plan_action')" field="plan_action" sortable>
                      <template #body="{ data }">
                        <span >{{data.plan_action?.toUpperCase()}}</span>
                      </template>                    
                    </Column>
                    <Column :header="$t('report.tb.status')" field="status">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ snakeCaseToCapitalCase(data.status) }}</span>
                      </template>
                    </Column>
                    <Column :header="$t('pm_cal.tb.code')" field="code"  sortable></Column>
                    <Column :header="$t('pm_cal.tb.type_name')" field="asset_type_name_en"></Column>
                    <Column :header="$t('pm_cal.tb.category_name')" field="category_name_en"></Column>
                    <Column :header="$t('pm_cal.tb.brand_name')" field="brand_name_en"></Column>
                    <Column :header="$t('pm_cal.tb.model_name')" field="model_name"></Column>
                    <Column :header="$t('pm_cal.tb.plan_type')" field="plan_type" sortable >
                      <template #body="{ data }">
                        <span >{{snakeCaseToCapitalCase(data.plan_type)}}</span>
                      </template>   
                    </Column>
                    <Column field="frequency" header-class="text-center" body-class="text-end pe-4" body-style="padding-right: 1.4rem !important" sortable >
                      <template #header>
                        <span >{{$t('pm_cal.tb.frequency')}}</span>
                      </template>                    
                    </Column>
                    <Column  field="start_plan_date" class="text-center" sortable >
                      <template #header>
                        <span >{{$t('pm_cal.tb.plan_date')}}</span>
                      </template>  
                      <template #body="{ data }">
                        <span >{{moment(data.start_plan_date).format("MM/YYYY")}}</span>
                      </template>
                    </Column>  
                    <Column :header="$t('pm_cal.tb.department')" field="department_name"></Column>
                    <Column :header="$t('pm_cal.work_order_result')" class="text-capitalize" field="pm_cal_result"></Column>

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
import { PmCalWorkOrderManagementListReq, PmCalWorkOrderManagementListRes } from "@/services/model/pm-cal.model";
import moment from "moment";
import { Option } from "@/services/model/common.model";
import { useDepartmentService } from "@/services/department.service";
import { useDataOptionService } from "@/services/data-options.service";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useAssetService } from "@/services/asset.service"; 

import {  numberWithComma, snakeCaseToCapitalCase, toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { useRouter } from "vue-router";
import { encode } from "js-base64";
import { useUserStore } from "@/stores/user.store";

const notification = useNotification(); 
const toast = toastMsg();
const router = useRouter();
const useStrore = useUserStore();

const APPROVE_PROCESS:string[] = ['waiting_approve', 'completed'];

const criteriaValue = ref<PmCalWorkOrderManagementListReq>({
  year: new Date()
});
const stateDt = useStateDataTable("pm-cal-work-order-approvement");
 
const pmcalPlanService = usePmCalAssetService();
const dataTableRef = ref<typeof MyDataTable | null>(null);

const departmentService = useDepartmentService();
const dataOptionService = useDataOptionService();

const brandService = useBrandService();
const modelService = useModelService();
const assetSetvice = useAssetService();

const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const assetTypeOption = ref<Option[]>([]);
const categoryOption = ref<Option[]>([]);
const departmentOption = ref<Option[]>([]);
const teamOption = ref<Option[]>([]);
const vendorOption = ref<Option[]>([]);
const groupingOption = ref<Option[]>([]);

const riskLevelOption = ref<Option[]>([]);
const workOrderStatusOption = ref<Option[]>([]);
const workOrderResultOption = ref<Option[]>([]);
const planTypeOption = ref<Option[]>([]);
const actionPmCalOption = ref<Option[]>([]);
const hasDocumentOption = ref<Option[]>([
  {code: "no_have", name: 'No Have'},
  {code: "have", name: 'Have'},
]);

// const formRules = computed<ValidationArgs>(() => ({
//   year: { required }
// }));

// const v$ = useVuelidate(formRules, criteriaValue, { $autoDirty: true, $lazy: true });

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
      teamOptionRes, 
      vendorOptionRes, 
      urgentStatusRes, 
      riskLevelRes,  
      deptOptionRes,
      brandOptionRes, 
      modelOptionRes,
      categoryOptionRes,
      assetTypeOptionRes,
      assetPmCalGroupingRes,
      workOrderResultOptionRes,
      workOrderStatusOptionRes,
      actionPmCalOptionRes,
    ] = await Promise.all([
      dataOptionService.getTeam(), 
      dataOptionService.getVendor(),
      dataOptionService.getPmCalType(),
      dataOptionService.getRiskLevel(),

      departmentService.getOption(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
      assetSetvice.getAssetCategoryOption(),
      assetSetvice.getAssetTypeOption(),

      dataOptionService.getAssetPmCalGrouping(),
      dataOptionService.getAssetPmCalWorkOrderResult(),
      dataOptionService.getAssetPmCalWorkOrderStatus(),
      dataOptionService.getPmCalAction(),
    ]);
    teamOption.value = teamOptionRes.data.data;
    vendorOption.value = vendorOptionRes.data.data;
    planTypeOption.value = urgentStatusRes.data.data;
    riskLevelOption.value = riskLevelRes.data.data;

    departmentOption.value = deptOptionRes.data.data;  
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
    categoryOption.value = categoryOptionRes.data.data;
    assetTypeOption.value = assetTypeOptionRes.data.data;

    groupingOption.value = assetPmCalGroupingRes.data.data;

    workOrderResultOption.value = workOrderResultOptionRes.data.data;
    workOrderStatusOption.value = workOrderStatusOptionRes.data.data;
    actionPmCalOption.value = actionPmCalOptionRes.data.data;

    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria?.value;
      criteriaValue.value.year = !!criteriaValue.value.year ? new Date(String(criteriaValue.value.year)) : null;
      criteriaValue.value.month = !!criteriaValue.value.month ? new Date(String(criteriaValue.value.month)) : null;
      criteriaValue.value.plan_year = !!criteriaValue.value.plan_year ? new Date(String(criteriaValue.value.plan_year)) : null;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function search(criteria: any) {
  // const searchValid = await v$.value.$validate();
  // if (!searchValid) {
  //   const msg = "Please fill the data required";
  //   // toast.warning(msg);
  //   throw new Error(msg);
  // }

  const response = await pmcalPlanService.getPmCalWorkOrderManagementList({ 
    ...criteria, 
    ...criteriaValue.value,
    year: (!!criteriaValue.value?.year && Number(moment(criteriaValue.value.year).format("YYYY"))) || null,
    month: (!!criteriaValue.value?.month && Number(moment(criteriaValue.value.month).format("MM"))) || null,
    plan_year: (!!criteriaValue.value?.plan_year && Number(moment(criteriaValue.value.plan_year).format("YYYY"))) || null,
  });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
 
  return response.data;
}

function clear() {
  criteriaValue.value = { };
  dataTableRef.value?.search({ page_index: 0 });
}

async function exportData() {
  void pmcalPlanService.exportPmCalWorkOrderManagement({  
    ...criteriaValue.value,
    year: (!!criteriaValue.value?.year && Number(moment(criteriaValue.value.year).format("YYYY"))) || null,
    month: (!!criteriaValue.value?.month && Number(moment(criteriaValue.value.month).format("MM"))) || null,
    plan_year: (!!criteriaValue.value?.plan_year && Number(moment(criteriaValue.value.plan_year).format("YYYY"))) || null,
  });
}

async function onProcess(data: PmCalWorkOrderManagementListRes){
  const { uuid, status, plan_action } = data;
  
  void router.push({ 
    name: "lessor-pm-cal-work-order-management-form", 
    params: { action: 
        (status === 'waiting_approve' && useStrore.isPermission('portal_pm_work_order_approval_edit')) ? 'approve' 
      : ( APPROVE_PROCESS.includes(status ?? "") && plan_action === 'pm' ) ? 'view' : 'process'
      , code: uuid 
    },
  });
}

async function onDelete(data: PmCalWorkOrderManagementListRes){
  const result = await notification.deleteConfirm("Are you sure for delete work order ?");
  if( !!result?.isConfirmed ) {
    const { uuid } = data;
    void await pmcalPlanService.deletePmCalWorkOrderManagement(uuid || "").then( _ => {
      toast.success("delete work order");
      dataTableRef.value?.search({ page_index: 0 });
    }).catch( err => {
      notification.error({error:err});
    })

  }
}

</script>

<style scoped></style>
