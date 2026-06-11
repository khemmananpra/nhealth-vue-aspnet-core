<template>
  <NHealthPage :title="$t('repair.title.work_order.list')" :on-load="onLoad">
    <div class="row">
      <div class="col-12">
        <Card>
          <template #content>
            <div class="row" style="row-gap: 10px;">
              <div class="col-12 col-md-3">
                <div class="group-text">
                  <label class="lb-count" ><span class="text-count s-new">{{ $t('repair.wd.status_new') }}</span></label>
                  <span class="text-count s-result">{{ workOrderStatusCount.status_new }} Jobs</span> 
                </div>
              </div>
              <div class="col-12 col-md-3">
                <div class="group-text"> 
                  <label class="lb-count" ><span class="text-count s-open">{{ $t('repair.wd.status_open') }}</span></label>
                  <span class="text-count s-result">{{ workOrderStatusCount.status_open }} Jobs</span>
                </div>
              </div>
              <div class="col-12 col-md-3">
                <div class="group-text"> 
                  <label class="lb-count" ><span class="text-count s-repairing">{{ $t('repair.wd.status_repairing') }}</span></label>
                  <span class="text-count s-result">{{ workOrderStatusCount.status_repairing }} Jobs</span>
                </div>
              </div>
              <div class="col-12 col-md-3">
                <div class="group-text"> 
                  <label class="lb-count" ><span class="text-count s-text">{{ $t('repair.wd.last_update') }}</span></label>
                  <!-- <span class="text-count s-result">{{ !!workOrderStatusCount.last_update ? moment(workOrderStatusCount.last_update).format("DD/MM/YYYY HH:mm:ss") : "-" }}</span> -->
                  <span class="text-count s-result">{{ !!workOrderStatusCount.last_update ? moment(new Date()).format("DD/MM/YYYY HH:mm:ss") : "-" }}</span>
                </div>
              </div>              
            </div> 
          </template>
        </Card>
      </div>
    </div>

    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
          <div class="row">

          <!-- #region Criteria input field -->
          
            <div class="col-12 col-md-4">
              <FormField :label="$t('repair.work_order')">
                  <InputText v-model="criteriaValue.work_order_no" :placeholder="$t('repair.work_order', {pre: $t('cm.enter')})" />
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

            <!-- <div class="col-12 col-md-4">
              <FormField :label="$t('report.serial')">
                  <InputText v-model="criteriaValue.serial_no" :placeholder="$t('report.serial', {pre: $t('cm.enter')})" />
              </FormField>
            </div>  -->
          <!-- #endregion -->

          <!-- #region Criteria dropdown/choose field row 1 -->

          <div class="col-12 col-md-4">
            <FormField :label="$t('repair.status')">
              <Dropdown
                v-model="criteriaValue.repair_status"
                :options="repairStatusOption"
                option-label="name"
                option-value="code"
                :placeholder="$t('repair.status', { pre: $t('cm.choose') })"
                :filter="true"
                style="height: 40px;"
                show-clear
              />
            </FormField>
          </div> 

          <div class="col-12 col-md-4">
            <FormField :label="$t('repair.sub_status')">
              <Dropdown
                v-model="criteriaValue.sub_status"
                :options="repairSubStatusOption"
                option-label="name"
                option-value="code"
                :placeholder="$t('repair.sub_status', { pre: $t('cm.choose') })"
                :filter="true"
                style="height: 40px;"
                show-clear
              />
            </FormField>
          </div> 

          <div class="col-12 col-md-4">
            <FormField :label="$t('repair.urgent_status')">
              <Dropdown
                v-model="criteriaValue.urgent_status"
                :options="urgentStatusOption"
                option-label="name"
                option-value="code"
                :placeholder="$t('repair.urgent_status', { pre: $t('cm.choose') })"
                :filter="false"
                style="height: 40px;"
                show-clear
              />
            </FormField>
          </div> 
 
          <!-- #endregion -->

          <!-- #region Criteria dropdown/choose row 2 --> 

            <div class="col-12 col-md-4">
              <FormField :label="$t('repair.team')">
                <Dropdown
                  v-model="criteriaValue.team"
                  :options="teamOption" 
                  :placeholder="$t('repair.team', { pre: $t('cm.choose') })"
                  :filter="true"
                  :showClear="true" 
                  option-label="name"
                  option-value="name"
                  style="height: 40px;"
                  reset-filter-on-hide
                />
              </FormField>
            </div>

            <div class="col-12 col-md-4">
              <FormField :label="$t('repair.repair_by')">
                <Dropdown
                  v-model="criteriaValue.repair_by"
                  :options="repairByOption" 
                  :placeholder="$t('repair.repair_by', { pre: $t('cm.choose') })"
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
              <FormField :label="$t('repair.vendor')">
                <Dropdown
                  v-model="criteriaValue.vendor"
                  :options="vendorOption" 
                  :placeholder="$t('repair.vendor', { pre: $t('cm.choose') })"
                  :filter="true"
                  :showClear="true" 
                  option-label="name"
                  option-value="name"
                  style="height: 40px;"
                  reset-filter-on-hide
                />
              </FormField>
            </div>

          <!-- #endregion -->

          <!-- #region Criteria dropdown/choose 3  -->

          <div class="col-12 col-md-4">
            <FormField :label="$t('repair.type_name')">
              <Dropdown
                v-model="criteriaValue.asset_type_id"
                :options="assetTypeOption"
                :placeholder="$t('repair.type_name', { pre: $t('cm.choose') })"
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
            <FormField :label="$t('repair.category_name')">
              <Dropdown
                v-model="criteriaValue.category_id"
                :options="categoryOptionWrap"
                :placeholder="$t('repair.category_name', { pre: $t('cm.choose') })"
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
            <FormField :label="$t('repair.risk_level')">
              <Dropdown
                v-model="criteriaValue.risk_level"
                :options="riskLevelOption"
                :placeholder="$t('repair.risk_level', { pre: $t('cm.choose') })"
                :filter="false"
                :showClear="true"
                option-label="name"
                option-value="code"
                style="height: 40px;"
                reset-filter-on-hide
              />
            </FormField>
          </div>

          <!-- #endregion -->

          <!-- #region Criteria Date/Dropdwon 4 -->

          <div class="col-12 col-md-4">
            <FormField :label="$t('assets.budget_year')" path="budget_year" >
              <Calendar
                v-model="criteriaValue.budget_year"
                view="year"
                dateFormat="yy"
                :placeholder="$t('assets.budget_year', { pre: $t('cm.select') })" 
                :show-icon="false"
              />
            </FormField>
          </div>

          <div class="col-12 col-md-4">
            <FormField :label="$t('repair.repair_location')">
              <Dropdown
                v-model="criteriaValue.repair_location"
                :options="repairLocationOption"
                :placeholder="$t('repair.repair_location', { pre: $t('cm.choose') })"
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
            <FormField :label="$t('repair.case_analyzing')">
              <Dropdown
                v-model="criteriaValue.case_analyzing"
                :options="caseAnalyzingOption"
                :placeholder="$t('repair.case_analyzing', { pre: $t('cm.choose') })"
                :filter="true"
                :showClear="true"
                option-label="name"
                option-value="name"
                style="height: 40px;"
                reset-filter-on-hide
              />
            </FormField>
          </div>

          <!-- #endregion -->
           
          <!-- #region Cirteria dropdown/choose 5 -->

          <div class="col-12 col-md-4">
            <FormField :label="$t('repair.request_date_start')" >
              <Calendar
                id="form-24h"
                v-model="criteriaValue.request_date_start"
                hourFormat="24"
                dateFormat="dd/mm/yy" 
                @date-select="(d:Date) => { 
                  // console.log( d );
                  if( !!criteriaValue.request_date_end && d > criteriaValue.request_date_end ) criteriaValue.request_date_end = null; 
                }"
                :placeholder="$t('repair.request_date_start', {pre: $t('cm.choose')})"
                show-icon
              />
            </FormField>
          </div>

          <div class="col-12 col-md-4">
            <FormField :label="$t('repair.request_date_end')" >
              <Calendar
                id="to-24h"
                v-model="criteriaValue.request_date_end"
                hourFormat="24"
                dateFormat="dd/mm/yy"
                :min-date="(criteriaValue.request_date_start as Date)"
                :placeholder="$t('repair.request_date_end', {pre: $t('cm.choose')})"
                show-icon
              />
            </FormField>
          </div>

          <div class="col-12 col-md-4">
            <FormField :label="$t('repair.request.type')">
              <Dropdown
                v-model="criteriaValue.request_type"
                :options="requestTypeOption"
                :placeholder="$t('repair.request.type', { pre: $t('cm.choose') })"
                :filter="false"
                :showClear="true"
                option-label="name"
                option-value="code"
                style="height: 40px;"
                reset-filter-on-hide
              />
            </FormField>
          </div>

          <!-- #endregion -->

          <!-- #region Cirteria dropdown/choose 7 -->
          <div class="col-12 col-md-4">
              <FormField :label="$t('repair.owner_department')">
                <Dropdown
                  v-model="criteriaValue.owner_department_id"
                  :options="departmentOption"
                  :placeholder="$t('repair.owner_department', { pre: $t('cm.choose') })"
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
              <FormField :label="$t('repair.request.department')">
                <Dropdown
                  v-model="criteriaValue.request_department_name"
                  :options="departmentOption"
                  :placeholder="$t('repair.request.department', { pre: $t('cm.choose') })"
                  :filter="true"
                  :showClear="true" 
                  option-label="name"
                  option-value="name"
                  style="height: 40px;"
                  reset-filter-on-hide
                />
              </FormField>
            </div>
           <!-- #endregion -->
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
                    id="tb-repair-work-order"
                    :row-class="handleRowClass"
                  >
                    <Column :header="$t('general.action')" style="min-width: 105px; max-width: 105px;" frozen>
                      <template #body="{ data }"> 
                        <div class="d-flex gap-2"> 
                          <Button size="small" rounded :class="`bn-in-tb status ${getColorStatusClass(data.repair_status)}`" />
                          <Button size="small" icon="pi pi-eye" outlined severity="primary" 
                            class="bn-in-tb" 
                            @click.prevent="gotoProcess(data, 'view')" 
                            v-if="userStrore.isPermission('portal_repair_work_order_engineer', 'portal_repair_work_order_view')"
                          />
                          <Button size="small" icon="pi pi-pencil" outlined severity="success" 
                            class="bn-in-tb" 
                            @click.prevent="gotoProcess(data, 'record')" 
                            v-if="!ENDPROCESS.includes(data.repair_status) && userStrore.isPermission('portal_repair_work_order_engineer')"
                          />
                        </div>
                      </template>
                    </Column> 
                    <Column :header="$t('repair.tb.code')" field="code" style="min-width: 105px; max-width: 105px; word-wrap: break-word;" frozen sortable/>
                    <Column :header="$t('repair.tb.request_date')" field="request_date" sortable>
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ moment(data.request_date).format("DD/MM/YYYY HH:mm:ss") }}</span>
                      </template>                    
                    </Column>
                    <Column :header="$t('repair.tb.closed_date')" field="closed_date" >
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ moment(data.closed_date).isValid() ? moment(data.closed_date).format("DD/MM/YYYY HH:mm:ss") : "" }}</span>
                      </template>                    
                    </Column>
                    <Column :header="$t('repair.tb.urgent_status')" field="urgent_status">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ snakeCaseToCapitalCase(data.urgent_status) }}</span>
                      </template>
                    </Column>
                    <Column :header="$t('repair.tb.work_order')" field="work_order_no" sortable/>
                    <!-- <Column :header="$t('repair.tb.request_type')" field="request_type">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ snakeCaseToCapitalCase(data.request_type) }}</span>
                      </template>
                    </Column> -->
                    <Column :header="$t('repair.tb.repair_by')" field="repair_by">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ snakeCaseToCapitalCase(data.repair_by) }}</span>
                      </template>
                    </Column>
                    <Column :header="$t('repair.tb.status')" field="repair_status">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ snakeCaseToCapitalCase(data.repair_status) }}</span>
                      </template>
                    </Column>
                    <Column :header="$t('repair.tb.sub_status')" field="sub_status">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ snakeCaseToCapitalCase(data.sub_status) }}</span>
                      </template>
                    </Column>
                    <Column :header="$t('repair.tb.category_name')" field="category_name_en" />
                    <Column :header="$t('repair.tb.brand_name')" field="brand_name_en" />
                    <Column :header="$t('repair.tb.model_name')" field="model_name" />
                    <Column :header="$t('repair.tb.serial_no')" field="serial_no" />
                    <!-- <Column :header="$t('repair.tb.cause_of_failure')" field="symptom">
                      <template #body="{ data }">
                        <pre class="h-100 overflow-hidden" style="font-family: inherit; margin: 0;">{{ snakeCaseToCapitalCase(data.symptom) }}</pre>
                      </template>
                    </Column> -->
                    <Column :header="`${$t('repair.tb.cause_of_failure')}`" style="max-width: 200px;">
                      <template #body="{ data }">
                        <div
                          class="truncate"
                          @click.prevent="handleOpenContentDialog(`${$t('repair.tb.cause_of_failure')}`, data.symptom)"
                        >
                          {{ data.symptom }}
                        </div>
                      </template>
                    </Column>
                    <!-- <Column :header="$t('repair.tb.requester')" field="symptom">
                      <template #body="{ data }">
                        <span class="text-capitalize">{{ data.first_name }} {{ data.last_name }}</span>
                      </template>
                    </Column> -->
                    <Column :header="$t('repair.tb.request_department')" field="department_name" />
                    <Column :header="$t('repair.tb.building')" field="building_name" />
                    <Column :header="$t('repair.tb.floor')" field="floor" />
                    <Column :header="$t('repair.tb.room')" field="room" />

                    <template #header-right >
                      <Button
                        icon="pi pi-file-excel"
                        severity="secondary"
                        outlined
                        size="small"
                        :label="$t('general.download_report')"
                        @click.prevent="exportData"
                        v-if="userStrore.isPermission('portal_repair_work_order_download')"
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
  
  <Dialog
    v-model:visible="openContentDialog"
    :draggable="false"
    :style="{ width: '40vw', marginTop: '60px' }"
    :breakpoints="{ '1199px': '60vw', '575px': '90vw' }"
    :header="`${dialog_content_header}`"
    position="top"
    modal
    > 
    <template #default>
      <div>
        {{ dialog_content_body }}
      </div>
    </template>
    <template #footer style="box-shadow: none; border: none !important"> 
      <div class="row">  
          <div class="col-12 col-md-6 text-start"> &nbsp; </div>
          <div class="col-12 col-md-6 text-start text-md-end">
            <Button severity="secondary" outlined :label="$t('general.close')" @click.prevent="openContentDialog = false" />
          </div> 
      </div>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import FormSearch from "@/components/content/FormSearch.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
 
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useRepairAssetService } from "@/services/repair.service"; 
import moment from "moment";
import { Option } from "@/services/model/common.model";
import { useDepartmentService } from "@/services/department.service";
import { useDataOptionService } from "@/services/data-options.service";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useAssetService } from "@/services/asset.service"; 

import { snakeCaseToCapitalCase, toastMsg } from "@/utils";
import { useRouter } from "vue-router";
import { encode } from "js-base64";
import { RepairWorkOrderSearchReq, RepairAssetSearchRes, RepairWorkOrderCountStatus } from "@/services/model/repair.model"; 
import { useUserStore } from "@/stores/user.store";

const userStrore = useUserStore();
const notification = useNotification(); 
const toast = toastMsg();
const router = useRouter();

const ENDPROCESS:string[] | null | undefined = ['close', 'cancel', 'cannot'];

const criteriaValue = ref<RepairWorkOrderSearchReq>({});
const stateDt = useStateDataTable("work-order-repair");
 
const reqService = useRepairAssetService();
const dataTableRef = ref<typeof MyDataTable | null>(null);

const departmentService = useDepartmentService();
const dataOptionService = useDataOptionService();

const brandService = useBrandService();
const modelService = useModelService();
const assetSetvice = useAssetService();

const openContentDialog = ref<boolean>(false);
const dialog_content_header = ref<string | null | undefined>("");
const dialog_content_body = ref<string | null | undefined>("");

// const brandOption = ref<Option[]>([]);
// const modelOption = ref<Option[]>([]);
const assetTypeOption = ref<Option[]>([]);
const categoryOption = ref<Option[]>([]);
const departmentOption = ref<Option[]>([]);
const requestTypeOption = ref<Option[]>([]);
const riskLevelOption = ref<Option[]>([]);
const repairLocationOption = ref<Option[]>([]);
const caseAnalyzingOption = ref<Option[]>([]);
const teamOption = ref<Option[]>([]);
const vendorOption = ref<Option[]>([]);
const repairByOption = ref<Option[]>([]);
const repairStatusOption = ref<Option[]>([]);
const repairSubStatusOption = ref<Option[]>([]);
const urgentStatusOption = ref<Option[]>([]);


const workOrderStatusCount = ref<RepairWorkOrderCountStatus>({});
  const intervalId = ref<number | null>(null)

const categoryOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.asset_type_id != undefined) {
    return categoryOption.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
  } else {
    return categoryOption.value;
  }
});

onMounted(() => { 
  intervalId.value = setInterval( () => {
    handleGetWorkOrderStatusCount();
  }, 600000) // 600,000 ms = 10 นาที
})

onBeforeUnmount(() => {
  if (intervalId.value !== null) {
    clearInterval(intervalId.value)
  }
})
 

async function onLoad() {
  try { 
    const [
      deptOptionRes, 
      categoryOptionRes,
      assetTypeOptionRes,  
      riskLevelOptionRes,
      teamOptionRes,
      vendorOptionRes,
      urgentStatusOptionRes,
      caseAnalyzingOptionRes,
      requestTypeOptionRes,

      repairStatusOptionRes,
      repairSubStatusOptionRes,
      reapirLocationOptionRes,
      repairByOptionRes,
      workOrderStatusCountRes,
    ] = await Promise.all([ 

      departmentService.getOption(),
      assetSetvice.getAssetCategoryOption(),
      assetSetvice.getAssetTypeOption(),  
      dataOptionService.getRiskLevel(),
      dataOptionService.getTeam(),
      dataOptionService.getVendor(),
      dataOptionService.getUrgentStatus(),
      dataOptionService.getCaseAnalyzing(),
      dataOptionService.getRepairRequestType(),

      dataOptionService.getAssetRepairHistoryStatus(),
      dataOptionService.getAssetRepairHistorySubStatus(),
      dataOptionService.getRepairLocation(),
      dataOptionService.getRepairBy(),
      reqService.getCountAssetRepairWorkOrderStatus()
    ]); 

    departmentOption.value = deptOptionRes.data.data;   
    categoryOption.value = categoryOptionRes.data.data;
    assetTypeOption.value = assetTypeOptionRes.data.data;  
    riskLevelOption.value = riskLevelOptionRes.data.data;

    teamOption.value = teamOptionRes.data.data;
    vendorOption.value = vendorOptionRes.data.data;
    urgentStatusOption.value = urgentStatusOptionRes.data.data;
    caseAnalyzingOption.value = caseAnalyzingOptionRes.data.data;
    requestTypeOption.value = requestTypeOptionRes.data.data;

    repairStatusOption.value = repairStatusOptionRes.data.data;
    repairSubStatusOption.value = repairSubStatusOptionRes.data.data;
    repairLocationOption.value = reapirLocationOptionRes.data.data;
    repairByOption.value = repairByOptionRes.data.data; 
    
    workOrderStatusCount.value = workOrderStatusCountRes.data.data;

    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria?.value;
      criteriaValue.value.budget_year = !!criteriaValue.value.budget_year ? new Date(String(criteriaValue.value.budget_year)) : null;
      criteriaValue.value.request_date_start = !!criteriaValue.value.request_date_start ? new Date(String(criteriaValue.value.request_date_start)) : null;
      criteriaValue.value.request_date_end = !!criteriaValue.value.request_date_end ? new Date(String(criteriaValue.value.request_date_end)) : null;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function search(criteria: any) { 

  const response = await reqService.searchAssetRepairWorkOrder({ 
    ...criteria, 
    ...criteriaValue.value, 
    budget_year: (!!criteriaValue.value?.budget_year && Number(moment(criteriaValue.value.budget_year).format("YYYY"))) || null,
  });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
 
  return response.data;
}

function clear() {
  criteriaValue.value = { };
  dataTableRef.value?.search({ page_index: 0 });
}

async function exportData() {
  void reqService.exportAssetRepairWorkOrder({...criteriaValue.value, });
}

async function gotoProcess(data: any, mode: string){
  const { uuid } = data;
  
  void router.push({ 
    name: "lessor-asset-repair-work-order-form", 
    params: { code: uuid, mode },
  });
}

function getColorStatusClass(status: string){
  if (status === 'new') return "status-new"
  else if(status === 'open') return "status-open"
  else if( ["in_process", "vendor_repairing", "engineer_repairing"].includes(status) ) return "status-process"
  else if( ["close"].includes(status) ) return "status-close"
  else if( ["cannot"].includes(status) ) return "status-close"
  else if( ["cancel"].includes(status) ) return "status-cancel"
  else return "status-none"
}
 
function handleRowClass(row:any) {
  const { urgent_status } = row;

  if( urgent_status === 'emergency') return "bg-urgent";

  return ""
}

async function handleGetWorkOrderStatusCount(){
  try { 
    const [ 
      workOrderStatusCountRes,
    ] = await Promise.all([  
      reqService.getCountAssetRepairWorkOrderStatus()
    ]);  
    
    workOrderStatusCount.value = workOrderStatusCountRes.data.data; 
  } catch (err) {
    notification.error({ error: err });
  }
}

function handleOpenContentDialog(header_string: string | null, content_string: string | null) {
  dialog_content_header.value = header_string;
  dialog_content_body.value = content_string;

  openContentDialog.value = true;
}

</script>

<style lang="scss">
#tb-repair-work-order table.p-datatable-table tbody tr td {
  padding-top: 8px !important;
  vertical-align: top !important;
} 

#tb-repair-work-order .p-button.p-button-icon-only {
  width: 1.8rem;
  height: 1.8rem !important;
  padding: 0.75rem 0;
}

#tb-repair-work-order .p-button.status {
  width: 1.8rem;
  height: 1.8rem !important;
  padding: 0.75rem 0;
  &.status-new{
    background-color: #FF6666;
    border: 1px solid #FF6666;
  }
  &.status-open{ 
    background-color: #55AAFF;
    border: 1px solid #55AAFF;
  }
  &.status-process{ 
    background-color: #FFCC33;
    border: 1px solid #FFCC33;
  }
  &.status-cancel{  
    background-color: #AAAAAA; 
    border: 1px solid #AAAAAA;
  }
  &.status-close{   
    background-color: #55BB22; 
    border: 1px solid #55BB22;
  }
  &.status-none{   
    background-color: #f51010; 
    border: 1px solid #f51010;
  }
} 

#tb-repair-work-order table.p-datatable-table tbody tr{
  &.bg-urgent {
    td {
      background: #FFDDDD;
    }
  }
}

.group-text{
  display: flex;
  row-gap: 4px;
  flex-direction: column;
  .lb-count {
    display: block;
    span { font-weight: 600; font-size: clamp(11px, .9vw, 16px); }
  }
  .text-count{
    padding: 2px 12px;
    border-radius: 8px;
  }
  .s-new{
    background: #E7382F66; 
    color: #7a1f1a;
  }
  .s-open{
    background-color: #007AFF66;
    color: #064991;
  }
  .s-repairing{
    background: #FCE69766; 
    color: #685f3f;
  }
  .s-text{ 
    background: #dadada66;
  }
  .s-result {
    font-size: clamp(11px, .8vw, 14px);
  }
}

.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 200px;
  cursor: pointer;
}
</style>
