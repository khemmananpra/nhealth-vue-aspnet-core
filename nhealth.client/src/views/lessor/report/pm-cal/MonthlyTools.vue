<template>
  <NHealthPage :title="$t('report.pmcalMonthlyTools')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="validateSearch" @on:clear="clear" :default-collapse="false">
          <div class="row">  
            <div class="col-12 col-md-4">
              <FormField :label="$t('report.plan_year')" path="plan_year" :vee-validate="v$" v-if="!criteriaValue.year">
                <Calendar
                  v-model="criteriaValue.plan_year"
                  view="year"
                  dateFormat="yy"
                  :placeholder="$t('report.y', { pre: $t('cm.select') })"
                />
              </FormField>
              <FormField :label="$t('report.plan_year')" path="plan_year" v-else="">
                <Calendar
                  v-model="criteriaValue.plan_year"
                  view="year"
                  dateFormat="yy"
                  :placeholder="$t('report.y', { pre: $t('cm.select') })"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.process_year')" path="year" :vee-validate="v$" v-if="!criteriaValue.plan_year">
                <Calendar
                  v-model="criteriaValue.year"
                  view="year"
                  dateFormat="yy"
                  :placeholder="$t('report.y', { pre: $t('cm.select') })"
                />
              </FormField>
              <FormField :label="$t('report.process_year')" path="year" v-else="">
                <Calendar
                  v-model="criteriaValue.year"
                  view="year"
                  dateFormat="yy"
                  :placeholder="$t('report.y', { pre: $t('cm.select') })"
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.process_month')" path="month" :vee-validate="v$" >
                <Calendar
                  v-model="criteriaValue.month"
                  view="month"
                  dateFormat="MM"
                  panel-class="hide-head-navigate"
                  :placeholder="$t('report.m', { pre: $t('cm.select') })"
                />
              </FormField>
            </div>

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
              <FormField :label="$t('report.code')">
                  <InputText v-model="criteriaValue.code" :placeholder="$t('report.code', {pre: $t('cm.enter')})" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.asset_id')">
                  <InputText v-model="criteriaValue.asset_id" :placeholder="$t('report.asset_id', {pre: $t('cm.enter')})" />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('report.status')">
                  <Dropdown
                    v-model="criteriaValue.status"
                    :options="reportMonthlyToolsStatusOption"
                    :placeholder="$t('report.status', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                    :filter="true"
                    option-label="name"
                    option-value="code"
                    style="height: 40px"
                    reset-filter-onHide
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
              dataKey=""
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
              
              <Column :header="$t('report.tb.m')" field="month_name"></Column>
              <Column :header="$t('report.tb.y')" field="year"></Column>
              <Column :header="$t('report.pmcal_report_tb.work_order')" field="work_order_no"></Column>
              <Column :header="$t('report.tb.customer')" field="hospital_name"></Column>
              <Column :header="$t('report.tb.department')" field="department_name"></Column>
              <Column :header="$t('report.tb.code')" field="code"></Column>
              <Column :header="$t('report.pmcal_report_tb.asset_id')" field="asset_id"></Column>
              <Column :header="$t('report.pmcal_report_tb.category_name')" field="category_name"></Column>
              <Column :header="$t('report.pmcal_report_tb.category_name_th')" field="category_name_th"></Column>
              <Column :header="$t('report.pmcal_report_tb.asset_name')" field="asset_name"></Column>
              <Column :header="$t('report.tb.brand_name')" field="brand_name"></Column>
              <Column :header="$t('report.tb.model_name_repair_cost_by_asset')" field="model_name"></Column>
              <Column :header="$t('report.pmcal_report_tb.serial_no')" field="serial_no"></Column>
              <Column :header="$t('report.tb.risk_level')" field="risk_level"></Column>
              <Column :header="$t('report.pmcal_report_tb.plan_action')" field="plan_action">
                <template #body="{ data }">
                  <span class="text-uppercase text-dark">{{ data.plan_action }}</span>
                </template>
              </Column>
              <Column :header="$t('report.pmcal_report_tb.grouping')" field="grouping">
                <template #body="{ data }">
                  <span class="text-capitalize" v-if="!!data.grouping">{{ snakeCaseToCapitalCase(data.grouping) }}</span>
                </template>
              </Column>
              <Column :header="$t('report.pmcal_report_tb.type')" field="plan_type">
                <template #body="{ data }">
                  <span class="text-capitalize" v-if="!!data.plan_type">{{ snakeCaseToCapitalCase(data.plan_type) }}</span>
                </template>
              </Column>
              <Column :header="$t('report.pmcal_report_tb.team')" field="team_name"></Column>
              <Column :header="$t('report.pmcal_report_tb.vendor')" field="vendor_name"></Column>
              <Column :header="$t('report.pmcal_report_tb.asset_status')" field="asset_status">
                <template #body="{ data }">
                  <span class="text-capitalize">{{ data.asset_status }}</span>
                </template>
              </Column>
              <Column :header="$t('report.pmcal_report_tb.date_plan')" field="end_plan_date">  
                <template #body="{ data }">
                    <span v-format:date="data.end_plan_date"></span>
                </template> 
              </Column>
              <Column :header="$t('report.pmcal_report_tb.status')" field="status">
                <template #body="{ data }">
                  <span class="text-capitalize">{{ snakeCaseToCapitalCase(data.status) }}</span>
                </template>
              </Column>
              <Column :header="$t('report.pmcal_report_tb.result')" field="result"></Column>
              <Column :header="$t('report.pmcal_report_tb.distribute_date')" field="distribute_date">  
                <template #body="{ data }">
                    <span v-format:date="data.distribute_date"></span>
                </template> 
              </Column>
              <Column :header="$t('report.pmcal_report_tb.pm_cal_date')" field="pm_cal_date">  
                <template #body="{ data }">
                    <span v-format:date="data.pm_cal_date"></span>
                </template> 
              </Column>
              <Column :header="$t('report.pmcal_report_tb.completion_date')" field="completion_date">  
                <template #body="{ data }">
                    <span v-format:date="data.completion_date"></span>
                </template> 
              </Column>
              <Column :header="$t('report.pmcal_report_tb.issue_date')" field="issue_date">  
                <template #body="{ data }">
                    <span v-format:date="data.issue_date"></span>
                </template> 
              </Column> 
              <Column :header="$t('report.pmcal_report_tb.reason')" field="reason"></Column>
              <Column :header="$t('report.pmcal_report_tb.pm_cal_cost')" field="pm_cal_cost">
                <template #body="{ data }">
                    <span>{{ numberWithComma(data.pm_cal_cost) }}</span>
                </template>               
              </Column>

              <Column :header="$t('report.pmcal_report_tb.remark')" field="remark"></Column>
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
import { ref, computed } from "vue";
import { parseJwt } from "@/utils/index";
import { usePmCalAssetService } from "@/services/pm-cal.service";
import { useDepartmentService } from "@/services/department.service";
import { useDataOptionService } from "@/services/data-options.service";


import { toastMsg } from "@/utils";
import { useUserStore } from "@/stores/user.store"; 
import { useDevice } from "@/stores/device.store";
import { ReportPmCalMonthlyToolsReq } from "@/services/model/report.model";
import { snakeCaseToCapitalCase, numberWithComma } from "@/utils";
import moment from "moment";
import { required, requiredIf } from "@vuelidate/validators";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";

const device = useDevice();
const userStore = useUserStore();
const notification = useNotification();
const pmcalService = usePmCalAssetService();
const departmentService = useDepartmentService(); 
const dataOptionService = useDataOptionService();
const stateDt = useStateDataTable("monthly-tools-report");
const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<ReportPmCalMonthlyToolsReq>({});
const reportMonthlyToolsStatusOption = ref<Option[]>([]);
const departmentOption = ref<Option[]>([]);
const vendorOption = ref<Option[]>([]);
const teamOption = ref<Option[]>([]);
const toast = toastMsg();
const authData = parseJwt(userStore.token.value);

async function onLoad() {
  try {
    const [
      reportMonthlyToolsStatusRes,
      deptOptionRes,
      vendorOptionRes,
      teamOptionRes
    ] = await Promise.all([
      dataOptionService.getAssetPmCalWorkOrderStatus(),
      departmentService.getOption(),
      dataOptionService.getVendor(),
      dataOptionService.getTeam(),
    ]);
    reportMonthlyToolsStatusOption.value = reportMonthlyToolsStatusRes.data.data;
    departmentOption.value = deptOptionRes.data.data;
    vendorOption.value = vendorOptionRes.data.data;
    teamOption.value = teamOptionRes.data.data;    

    criteriaValue.value.plan_year = new Date();
    criteriaValue.value.month = new Date();
    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria.value; 
      criteriaValue.value.plan_year = !!criteriaValue.value.plan_year ? new Date(String(criteriaValue.value.plan_year)) : new Date();
      criteriaValue.value.year = !!criteriaValue.value.year ? new Date(String(criteriaValue.value.year)) :  null;
      criteriaValue.value.month = !!criteriaValue.value.month ? new Date(String(criteriaValue.value?.month)) :  new Date();
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

const formRule = computed<ValidationArgs<ReportPmCalMonthlyToolsReq>>(() => ({
  year: { required:requiredIf(!criteriaValue.value.plan_year && !criteriaValue.value.year) },
  plan_year: { required:requiredIf(!criteriaValue.value.plan_year && !criteriaValue.value.year) },
  month: { required:requiredIf(!criteriaValue.value.month && !criteriaValue.value.month) },
}));
const v$ = useVuelidate(formRule, criteriaValue, { $autoDirty: true, $lazy: true });

async function validateSearch() {
    const valid = await v$.value.$validate();
    if (!valid) {
      toast.warning('Please enter the value for "Process Month" and "Plan Year" or "Process Year" ');
      return;
    } else dataTableRef.value?.search({ page_index: 0 });
  }

async function search(criteria: any) {
  const response = await pmcalService.getPmCalMonthlyTools({
    ...criteria,
    ...criteriaValue.value, 
    plan_year:  (!!criteriaValue.value?.plan_year && moment(criteriaValue.value.plan_year).format("YYYY") )  || null,
    year:  (!!criteriaValue.value?.year && moment(criteriaValue.value.year).format("YYYY") )  || null,
    month: (!!criteriaValue.value?.month && moment(criteriaValue.value?.month).format("MM") ) || null,
  });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
 
  return response.data;
}

function clear() {
  criteriaValue.value = {
        plan_year: new Date(),
        month: new Date(), 
    };
  dataTableRef.value?.search({ page_index: 0 });
}

async function onDownloadReport() {
  void pmcalService.downloadPmCalMonthlyTools({ 
    ...criteriaValue.value, 
    plan_year:  (!!criteriaValue.value?.plan_year && moment(criteriaValue.value.plan_year).format("YYYY") )  || null,
    year:  (!!criteriaValue.value?.year && moment(criteriaValue.value.year).format("YYYY") )  || null,
    month: (!!criteriaValue.value?.month && moment(criteriaValue.value?.month).format("MM") ) || null,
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
