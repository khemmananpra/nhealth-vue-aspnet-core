<template>
  <NHealthPage :title="$t('pm_cal.title.work_order')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
          <div class="row">
            <div class="col-12 col-md-6">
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
            <div class="col-12 col-md-6">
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
                        <Button size="small" icon="pi pi-eye" outlined severity="secondary" @click="onDetail(data)" />
                      </template>
                    </Column> 
                    <Column :header="$t('pm_cal.tb.process_year')" field="process_year"></Column>
                    <Column :header="$t('pm_cal.tb.customer')" field="customer_name"></Column>
                    <Column :header="$t('pm_cal.tb.department')" field="department_name"></Column>
                    <Column :header="$t('general.master.created_date')" field="created_date" sortable>
                      <template #body="{ data }">
                        <span v-format:datetime="data.created_date"></span>
                      </template>
                    </Column>
                    <Column :header="$t('general.master.created_by')" field="created_by" sortable></Column>
                    <Column :header="$t('pm_cal.tb.total_asset')" field="total_asset" class="text-end" style="padding-right: 1rem !important;" >
                      <template #body="{ data }">
                        <span>{{ numberWithComma(data.total_asset, 0) }}</span>
                      </template> 
                    </Column> 

                    <template #header-right >
                      <Button
                        icon="pi pi-file-excel"
                        severity="secondary"
                        outlined
                        size="small"
                        :label="$t('general.download_report')"
                        @click.prevent="exportData" 
                      />
                      <Button
                        icon="pi pi-plus"
                        size="small"
                        :label="$t('pm_cal.new')"
                        @click.prevent="onAdd" 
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
import { useDepartmentService } from "@/services/department.service";
import {  numberWithComma } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { useRouter } from "vue-router";
import { encode } from "js-base64";

const notification = useNotification(); 
const router = useRouter();

const criteriaValue = ref<PmCalWorkOrderReq>({
  year: new Date()
});
const stateDt = useStateDataTable("pm-cal-work-order");
 
const pmcalPlanService = usePmCalAssetService();
const dataTableRef = ref<typeof MyDataTable | null>(null);

const departmentService = useDepartmentService();
const departmentOption = ref<Option[]>([]);

const formRules = computed<ValidationArgs>(() => ({
  year: { required }
}));

const v$ = useVuelidate(formRules, criteriaValue, { $autoDirty: true, $lazy: true });

async function onLoad() {
  try { 
    const [deptOptionRes] = await Promise.all([departmentService.getOption()]);
    departmentOption.value = deptOptionRes.data.data;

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

  const response = await pmcalPlanService.getPmCalWorkOrderList({ 
    ...criteria, 
    ...criteriaValue.value,
    year: (!!criteriaValue.value?.year && Number(moment(criteriaValue.value.year).format("YYYY"))) || (new Date().getFullYear()),
  });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
 
  return response.data;
}

function clear() {
  criteriaValue.value = {year: new Date()};
  dataTableRef.value?.search({ page_index: 0 });
}

async function exportData() {
  void pmcalPlanService.exportPmCalWorkOrder({  
    ...criteriaValue.value,
    year: (!!criteriaValue.value?.year && Number(moment(criteriaValue.value.year).format("YYYY"))) || (new Date().getFullYear()),
  });
}

function onAdd(){
  void router.push({ name: "lessor-pm-cal-work-order-create"});
}

async function onDetail(data: PmCalWorkOrderRes){
  const { department_id, process_year:year, group_work_order_uuid } = data;
  
  void router.push({ 
    name: "lessor-pm-cal-work-order-detail", 
    params: { parm: encode( JSON.stringify({department_id, year:Number(year), group_work_order_uuid }) ) },
  });
}

</script>

<style scoped></style>
