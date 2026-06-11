<template>
  <NHealthPage :title="$t('asset.repair_history')" :on-load="onLoad">
    <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
      <div class="row">
        <div class="col-12 col-md-4">
          <FormField :label="$t('general.request_type')">
            <Dropdown
              v-model="criteriaValue.request_type"
              :options="requestTypeOptions"
              option-label="name"
              option-value="code"
              :placeholder="`${$t('general.input')} ${$t('general.request_type')}`"
              :filter="true"
              @change="onStatusChange"
            />
          </FormField>
        </div>
        <div class="col-12 col-md-4">
          <FormField :label="$t('general.date_from')">
            <Calendar
              v-model="criteriaValue.request_date_from"
              showIcon
              dateFormat="dd/mm/yy"
              :placeholder="`${$t('general.choose')} ${$t('general.date_from')}`"
              :maxDate="(criteriaValue.request_date_to as Date)"
              style="height: 40px;"
            />
          </FormField>
        </div>
        <div class="col-12 col-md-4">
          <FormField :label="$t('general.date_to')">
            <Calendar
              v-model="criteriaValue.request_date_to"
              showIcon
              dateFormat="dd/mm/yy"
              :placeholder="`${$t('general.choose')} ${$t('general.date_to')}`"
              :minDate="(criteriaValue.request_date_from as Date)"
            />
          </FormField>
        </div>
        <div class="col-12 col-md-4">
          <FormField :label="$t('general.status')">
            <Dropdown
              v-model="criteriaValue.repair_status"
              :options="repairStatusOptions"
              option-label="name"
              option-value="code"
              :placeholder="`${$t('general.input')} ${$t('general.status')}`"
              :filter="false"
              style="height: 40px;"
            />
          </FormField>
        </div>
        <div class="col-12 col-md-4">
          <FormField :label="$t('general.ticket_no')">
            <InputText v-model="criteriaValue.ticket_no" :placeholder="`${$t('general.input')} ${$t('general.ticket_no')}`" />
          </FormField>
        </div>
        <div class="col-12 col-md-4">
          <FormField :label="$t('asset.code')">
            <InputText v-model="criteriaValue.code" :placeholder="`${$t('general.input')} ${$t('asset.code')}`" />
          </FormField>
        </div>
        <div class="col-12 col-md-4">
          <FormField :label="$t('pm_cal.work_order')">
            <InputText v-model="criteriaValue.work_order_no" :placeholder="`${$t('general.input')} ${$t('pm_cal.work_order')}`" />
          </FormField>
        </div>
        <div class="col-12 col-md-4">
          <FormField :label="$t('asset.serial_no')">
            <InputText v-model="criteriaValue.serial_no" :placeholder="`${$t('general.input')} ${$t('asset.serial_no')}`" />
          </FormField>
        </div>
        <div class="col-12 col-md-4">
          <FormField :label="$t('general.department')">
            <Dropdown
              v-model="criteriaValue.department_name"
              :options="departmentOption"
              option-label="name"
              option-value="name"
              :placeholder="`${$t('general.choose')} ${$t('general.department')}`"
              :filter="true"
              style="height: 40px;"
            />
          </FormField> 
        </div>
      </div>
    </FormSearch>
    <div class="row">
      <div class="col">
        <!-- ref="dataTableRef"
              :search-function="onSearch"
              :initial-search="true"
              :initial-pagination="paginationd"
              hidden-all-button
              hidden-header -->
        <Card>
          <template #content>
            <MyDataTable
              ref="dataTableRef"
              :search-function="onSearch"
              hidden-add-button
              hidden-view-button
              hidden-edit-button
              hidden-delete-button
              :hidden-export-button="false"
              @on:paging="onChangePage"
              :initial-pagination="paginationd"
              @on:export="onDownloadReport" 
            >
              <Column :header="$t('general.action')" style="min-width: 90px; max-width: 90px;" frozen>
                <template #body="{ data }"> 
                  <div class="d-flex gap-2"> 
                    <Button size="small" outlined severity="warning" class="bn-in-tb bn-w" @click.prevent="handleOpenTimelineStatus(data)" >
                      <span class="material-symbols-outlined">timeline</span>
                    </Button>
                    <Button size="small" outlined severity="primary" class="bn-in-tb bn-w" 
                      @click.prevent="onViewAsset(data)"
                      v-if="data.request_type === 'asset repair'"
                    > 
                      <span class="material-symbols-outlined">visibility</span> 
                    </Button>
                  </div>
                </template>
              </Column>
              <Column :header="`${$t('general.request.date')}`" field="request_date" style="width: 100px" sortable>
                <template #body="{ data }">
                  <span>{{ moment(data.request_date).format("DD/MM/YYYY HH:mm:ss") }}</span>
                </template>
              </Column>
              <Column :header="`${$t('repair.tb.closed_date')}`" field="closed_date" style="width: 100px">
                <template #body="{ data }">
                  <span>{{ moment(data.closed_date).isValid() ? moment(data.closed_date).format("DD/MM/YYYY HH:mm:ss") : "" }}</span>
                </template>
              </Column>
              <Column :header="`${$t('pm_cal.work_order')}`" field="work_order_no"></Column>
              <Column :header="`${$t('general.ticket_no')}`" field="ticket_no"></Column>
              <Column :header="`${$t('general.request_type')}`" field="request_type">
                <template #body="{ data }">
                  <span class="text-capitalize">{{ snakeCaseToCapitalCase(  data.request_type ) }} </span>
                </template>              
              </Column>
              <Column :header="`${$t('repair.urgent_status')}`" field="urgent_status">
                <template #body="{ data }">
                  <span class="text-capitalize">{{ snakeCaseToCapitalCase(  data.urgent_status ) }} </span>
                </template>  
              </Column>
              <Column :header="`${$t('asset.code')}`" field="code"></Column>
              <!-- <Column :header="`${$t('repair.request.component_name')}`" field="component_name"></Column> -->
              <Column :header="`${$t('repair.request.component_name')}`" style="max-width: 200px;">
                <template #body="{ data }">
                  <div
                    class="truncate"
                    @click.prevent="handleOpenContentDialog(`${$t('repair.request.component_name')}`, data.component_name)"
                  >
                    {{ data.component_name }}
                  </div>
                </template>
              </Column>
              <!-- <Column :header="`${$t('repair.request.component_detail')}`" field="component_detail"></Column> -->
              <Column :header="`${$t('repair.request.component_detail')}`" style="max-width: 200px;">
                <template #body="{ data }">
                  <div
                    class="truncate"
                    @click.prevent="handleOpenContentDialog(`${$t('repair.request.component_detail')}`, data.component_detail)"
                  >
                    {{ data.component_detail }}
                  </div>
                </template>
              </Column>
              <!-- <Column header="Location" field="repair_vendor_name">
                <template #body="{ data }">
                  <span class="text-capitalize">{{ data.room }} {{ !!data?.floor ? `Floor ${data.floor}` : "" }} </span>
                </template>
              </Column> -->
              <Column :header="`${$t('asset.status')}`" field="repair_status">
                <template #body="{ data }">
                  <span class="text-capitalize">{{ snakeCaseToCapitalCase(  data.repair_status ) }} </span>
                </template>  
              </Column>
              <!-- <Column :header="`${$t('general.symptom')}`" field="symptom"></Column> -->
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
              <!-- <Column :header="`${$t('general.cost')}`" field="total_cost" class="txt-end" style="text-align: end; padding-right: 1.3rem !important">
                <template #body="{ data }">
                  <span>{{ numberWithComma(data.total_cost) }}</span>
                </template>
              </Column> -->    
              <!-- <Column :header="$t('general.request.date')" field="request_date">
                <template #body="{ data }">
                  <span>{{ moment(data.request_date).format("DD/MM/YYYY") }}</span>
                </template>
              </Column> -->
              <Column :header="$t('general.request.name')">
                <template #body="{ data }">
                  <span class="text-capitalize">{{ data.first_name }} {{ data.last_name }} </span>
                </template>
              </Column>
              <Column :header="`${$t('repair.request.phone')}`" field="tel_no"></Column>
              <Column :header="`${$t('repair.request.position')}`" field="user_position"></Column>
              <Column :header="`${$t('repair.request.department')}`" field="department_name"></Column>
              <Column :header="`${$t('repair.contact.name')}`" field="contact_name"></Column>
              <Column :header="`${$t('repair.contact.position')}`" field="contact_position"></Column>
              <Column :header="`${$t('repair.contact.phone')}`" field="contact_tel_no"></Column>
              <Column :header="`${$t('general.attachment')}`" field="other">
                <template #body="{ data }">
                  <div class="d-flex align-items-center gap-2">
                    <Button
                      icon="pi pi-download"
                      outlined
                      aria-label="Download"
                      style="box-shadow: none; height: 24px; width: 24px"
                      v-if="!!data?.file_uuid"
                      @click="handleDownloadReport(data)"
                      class="bn-sub"
                    />
                  </div>
                </template>
              </Column>
            </MyDataTable>
          </template>
        </Card>
      </div>
    </div>
  </NHealthPage>

  <Dialog
    v-model:visible="openedTimeLine"
    :header="$t('repair.title.timeline_status')"
    :draggable="false" 
    :style="{ width: `${device.isMobile.value ? '98vw' : '20vw'}`, 'margin-top': '60px' }"
    :breakpoints="{ '1299px': '85vw', '575px': '98vw' }" 
    position="topright"
    content-style="padding: .754rem; height: 100vh;"
    id="nHealth-box-repair-time-line-status"
    @after-hide="() => code = null"
    dismissable-mask
    modal
    > 
    <template #default>
      
      <div class="row h-100">
        <div class="col-12">
          <Card class="h-100">
            <template #content>
              <template v-if="!!code">
                <RepairHistoryTimeLineStatus :code="code ?? ''" />
              </template>
            </template>
          </Card>
        </div>
      </div>
    </template>
    <template #footer style="box-shadow: none; border: none !important"> 
      <div class="row">  
          <div class="col-12 col-md-6 text-start"> &nbsp; </div>
          <div class="col-12 col-md-6 text-start text-md-end">
            <Button severity="secondary" outlined :label="$t('general.close')" @click.prevent="openedTimeLine = false" />
          </div> 
      </div>
    </template>
  </Dialog>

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
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import FormSearch from "@/components/content/FormSearch.vue";
import { useAssetService } from "@/services/asset.service";
import { snakeCaseToCapitalCase, toastMsg } from "@/utils";
import { computed, onMounted, ref } from "vue";
import moment from "moment";
import { RepairAssetHistoryViewRequest, AssetItemsSearchRepairResponse } from "@/services/model/asset.model";
import { useDataOptionService } from "@/services/data-options.service";
import { Option } from "@/services/model/common.model";
import { numberWithComma } from "@/utils";
import { useDepartmentService } from "@/services/department.service";
import { useStateDataTable } from "@/stores/datatable.store";
import { useRouter } from "vue-router";
import { encode } from "js-base64";
import Card from "primevue/card";
import { useDevice } from "@/stores/device.store";
import RepairHistoryTimeLineStatus from "./RepairHistoryTimeLineStatus.vue";
import Loader from "@/components/layout/Loader.vue";

const device = useDevice();
const router = useRouter();
const toast = toastMsg();
const assetService = useAssetService();
const dataOptionsService = useDataOptionService();
const departmentService = useDepartmentService();

const dataTableRef = ref<typeof MyDataTable | null>(null); 
const criteriaValue = ref<RepairAssetHistoryViewRequest>({});

const paginationd = ref({
  page_size: Number(localStorage.getItem("page_size")) || 10,
  page_index: Number(localStorage.getItem("page_index")) || 0,
  total_records: 0,
});


const urgentStatusOptions = ref<Option[]>();
const requestTypeOptions = ref<Option[]>();
const departmentOption = ref<Option[]>([]);
const repairStatusOptions = ref<Option[]>();

const openedTimeLine = ref<boolean>(false);
const code = ref<string | null | undefined>("");

const openContentDialog = ref<boolean>(false);
const dialog_content_header = ref<string | null | undefined>("");
const dialog_content_body = ref<string | null | undefined>("");

const stateDt = useStateDataTable("borrow-asset");

async function onLoad() {
  try {
    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria.value;
    }

    criteriaValue.value.request_date_from = criteriaValue.value.request_date_from ? new Date(criteriaValue.value.request_date_from) : null;
    criteriaValue.value.request_date_to = criteriaValue.value.request_date_to ? new Date(criteriaValue.value.request_date_to) : null;

    const [urgentStatusOptionRes, requestTyppeOptionRes, departmentOptionRes, repairStatusOptionRes] = await Promise.all([
      dataOptionsService.getUrgentStatus(),
      dataOptionsService.getRepairRequestType(),
      departmentService.getOption(),
      dataOptionsService.getReportRepairStatus(),
    ]);
    urgentStatusOptions.value = urgentStatusOptionRes.data.data;
    requestTypeOptions.value = requestTyppeOptionRes.data.data;
    departmentOption.value = departmentOptionRes.data.data;
    repairStatusOptions.value = repairStatusOptionRes.data.data;
  } catch (err: any) {
    const {
      data: { code, message },
    } = err?.response;
    toast.error(message || "Error request fail");
  }
}
async function onSearch(criteria: any) {
  let criteriaReq: RepairAssetHistoryViewRequest = {
    ...criteriaValue,
    request_type: criteriaValue.value.request_type,
    request_date_from: criteriaValue.value.request_date_from,
    request_date_to: criteriaValue.value.request_date_to,
    repair_status: criteriaValue.value.repair_status,
    ticket_no: criteriaValue.value.ticket_no,
    code: criteriaValue.value.code,
    // item_no: criteriaValue.value.item_no,
    work_order_no: criteriaValue.value.work_order_no,
    serial_no: criteriaValue.value.serial_no,
    department_name: criteriaValue.value.department_name,
  };
  const response = await assetService.searchRepairAssetHistoryView({ ...criteria, ...criteriaReq });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
  return response.data;
}
function onChangePage(e) {
  localStorage.setItem("page_size", e.rows);
  localStorage.setItem("page_index", e.page);
}
function handleDownloadReport(val: AssetItemsSearchRepairResponse) {
  const { file_uuid } = val;
  void assetService.downloadRepairReport(file_uuid || "").catch((err) => {
    //console.log(err);
  });
}
function onStatusChange(event) {
  // console.log(event.value, "event.value");
  // localStorage.setItem("status_local", event.value);
}
function clear() {
  criteriaValue.value = {};
  let criteriaReq: RepairAssetHistoryViewRequest = {
    ...criteriaValue,
    request_type: undefined,
    request_date_from: undefined,
    request_date_to: undefined,
    repair_status: undefined,
    ticket_no: undefined,
    code: undefined,
    // item_no: undefined,
    work_order_no: undefined,
    serial_no: undefined,
    department_name: undefined,
    //status: "booking",
  };
  criteriaValue.value = criteriaReq;
  // localStorage.setItem("status_local", "");
  dataTableRef.value?.search();
}

async function onDownloadReport() {
  let criteriaReq: RepairAssetHistoryViewRequest = {
    request_type: criteriaValue.value.request_type,
    request_date_from: criteriaValue.value.request_date_from,
    request_date_to: criteriaValue.value.request_date_to,
    repair_status: criteriaValue.value.repair_status,
    ticket_no: criteriaValue.value.ticket_no,
    code: criteriaValue.value.code,
    work_order_no: criteriaValue.value.work_order_no,
    //item_no: criteriaValue.value.item_no,
    serial_no: criteriaValue.value.serial_no,
    department_name: criteriaValue.value.department_name,
  };
  void assetService.downloadRepairHistoryDetailReport(criteriaReq);
}

function onViewAsset(e:any) {
  void router.push({
    name: "lessor-asset-management-form",
    params: {
      mode: "view",
      param: encode(
        JSON.stringify({
          id: e?.asset_uuid,
        })
      ),
    },
  });
}

function handleOpenTimelineStatus(e:AssetItemsSearchRepairResponse){
  const { uuid } = e;
  code.value = uuid;

  openedTimeLine.value = true;
}

function handleOpenContentDialog(header_string: string | null, content_string: string | null) {
  dialog_content_header.value = header_string;
  dialog_content_body.value = content_string;

  openContentDialog.value = true;
}

</script>
<style lang="scss">
.bn-w{
  width: 1.65rem;
  height: 1.65rem !important;
}

.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 200px;
  cursor: pointer;
}
</style>