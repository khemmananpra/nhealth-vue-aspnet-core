<template>
  <MyDataTable
    ref="dataTableRef"
    @on:paging="onChangePage"
    :search-function="onSearch"
    :initial-search="false"
    :initial-pagination="paginationd"
    hidden-all-button
    hidden-header
  >
    <Column :header="`${$t('general.no')}`" style="width: 60px">
      <template #body="{ index }">
        <span class="text-capitalize">{{ index + 1 }}</span>
      </template>
    </Column>
    <Column :header="`${$t('general.date')}`" field="request_date" style="width: 100px">
      <template #body="{ data }">
        <span>{{ moment(data.request_date).format("DD/MM/YYYY") }}</span>
      </template>
    </Column>
    <Column :header="`${$t('general.request_type')}`" field="request_type"></Column>
    <Column :header="`${$t('general.ticket_no')}`" field="ticket_no"></Column>
    <Column :header="`${$t('general.department')}`" field="department_name"></Column>
    <Column :header="`${$t('general.location')}`" field="repair_vendor_name">
      <template #body="{ data }">
        <span class="text-capitalize">{{ data.room }} {{ !!data?.floor ? `Floor ${data.floor}` : "" }} </span>
      </template>
    </Column>
    <Column :header="`${$t('general.symptom')}`" field="symptom"></Column>
    <Column :header="`${$t('general.status')}`" field="repair_status">
      <template #body="{ data }">
        <span class="text-capitalize">{{ snakeCaseToCapitalCase(  data.repair_status ) }} </span>
        <!-- <span class="text-capitalize" v-if="data.repair_status === 'close'">Close</span>
        <span class="text-capitalize" v-else-if="data.repair_status === 'open'">Open</span>
        <span class="text-capitalize" v-else>New</span> -->
      </template>
    </Column>
    <Column :header="`${$t('general.cost')}`" field="repair_cost" class="txt-end" style="text-align: end; padding-right: 1.3rem !important">
      <template #body="{ data }">
        <span>{{ numberWithComma(data.repair_cost) }}</span>
      </template>
    </Column>
    <Column :header="`${$t('general.action')}`" field="other">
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
          <!-- <Button
            icon="pi pi-pencil"
            outlined
            aria-label="Edit"
            style="box-shadow: none; height: 24px; width: 24px"
            v-if="data?.repair_status?.toLowerCase() !== 'close' && userStore.isPermission('portal_asset_management_repair_edit')"
            @click="handleEdit(data, 'edit')"
            severity="success"
          /> -->
          <Button
            icon="pi pi-eye"
            outlined
            aria-label="View"
            style="box-shadow: none; height: 24px; width: 24px"
            v-if="userStore.isPermission('portal_asset_management_repair_view')"
            @click="handleEdit(data, 'view')"
            class="p-button p-button-warning p-button-outlined"
          />
        </div>
      </template>
    </Column>
  </MyDataTable>

  <Dialog
    v-model:visible="visible"
    :draggable="false"
    :style="{ width: '50vw', marginTop: '60px' }"
    :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    :header="$t('asset.repair_history')"
    position="top"
    modal
  >
    <div class="container-xl container-fluid service-request-form-layout">
      <Divider align="left" type="solid">
        <b>{{ $t("general.request_type") }}</b>
      </Divider>
      <div class="row">
        <div class="col-12 col-md-6 pt-1 py-3">
          <FormField label="Repair by" path="request_type" label-type="custom">
            <div class="d-flex flex-wrap align-items-center gap-4" style="row-gap: 5px !important">
              <div class="d-flex gap-5 align-items-center flex-wrap flex-grow-1">
                <div class="d-flex align-items-baseline gap-2">
                  <RadioButton v-model="formValue.request_type" inputId="request-asset-repair" name="request_type" value="asset repair" disabled />
                  <label for="request-asset-repair" class="ml-2">{{ $t("general.asset_repair") }}</label>
                </div>
                <div class="d-flex align-items-baseline gap-2 flex-grow-1">
                  <RadioButton v-model="formValue.request_type" inputId="request-component-repair" name="request_type" value="component repair" disabled />
                  <label for="request-component-repair" class="ml-2">{{ $t("general.component_repair") }}</label>
                </div>
              </div>
            </div>
          </FormField>
        </div>
      </div>
      <Divider align="left" type="solid">
        <b>Asset Information</b>
      </Divider>
      <div class="row">
        <div class="col-12 col-md-6">
          <FormField label="เลขที่เครื่องมือ / Item No." path="item_no">
            <InputText v-model="formValue.item_no" disabled />
          </FormField>
        </div>
        <div class="col-12 col-md-6">
          <FormField label="ID Code" path="code">
            <InputText v-model="formValue.code" disabled />
          </FormField>
        </div>
        <div class="col-12 col-md-6">
          <FormField label="ชื่ออุปกรณ์ / Asset Name" path="asset_name">
            <InputText v-model="formValue.asset_name" disabled />
          </FormField>
        </div>
        <div class="col-12 col-md-6">
          <FormField label="หมายเลขเครื่อง / Serial Number (S/N)" path="serial_no">
            <InputText v-model="formValue.serial_no" disabled />
          </FormField>
        </div>
        <div class="col-12 col-md-6">
          <FormField label="แผนก / Department" path="department_name">
            <InputText v-model="formValue.department_name" disabled />
          </FormField>
        </div>
        <div class="col-12 col-md-6">
          <FormField label="อาคาร / Building" path="building_name">
            <InputText v-model="formValue.building_name" disabled />
          </FormField>
        </div>
        <div class="col-12 col-md-6">
          <FormField label="ชั้น / Floor" path="floor">
            <InputText v-model="formValue.floor" disabled />
          </FormField>
        </div>
        <div class="col-12 col-md-6">
          <FormField label="ห้อง / Room" path="room">
            <InputText v-model="formValue.room" disabled />
          </FormField>
        </div>
      </div>
      <Divider align="left" type="solid">
        <b>Repair Information</b>
      </Divider>
      <div class="row">
        <div class="col-12 col-md-12">
          <FormField label="สาเหตุแจ้งซ่อม / Cause of failure" path="symptom">
            <Textarea rows="5" v-model="(formValue.symptom as any)" disabled />
          </FormField>
        </div>

        <div class="col-12 col-md-4">
          <template v-if="actionMode !== 'view'">
            <FormField :label="$t('repair.labor_cost')" path="labor_cost" :vee-validate="v$">
              <InputNumber v-model="(formValue.labor_cost as any)" inputId="locale-user" :minFractionDigits="2" style="height: 40px" />
            </FormField>
          </template>

          <template v-else>
            <FormField :label="$t('repair.labor_cost')" path="labor_cost">
              <InputNumber v-model="(formValue.labor_cost as any)" inputId="locale-user" :minFractionDigits="2" style="height: 40px"  disabled />
            </FormField>
          </template> 
        </div>

        <div class="col-12 col-md-4">
          <template v-if="actionMode !== 'view'">
            <FormField :label="$t('repair.spare_parts_cost')" path="spare_parts_cost" :vee-validate="v$">
              <InputNumber v-model="(formValue.spare_parts_cost as any)" inputId="locale-user" :minFractionDigits="2" style="height: 40px"/>
            </FormField>
          </template>

          <template v-else>
            <FormField :label="$t('repair.spare_parts_cost')" path="spare_parts_cost">
              <InputNumber v-model="(formValue.spare_parts_cost as any)" inputId="locale-user" :minFractionDigits="2" style="height: 40px" disabled />
            </FormField>
          </template> 
        </div>

        <div class="col-12 col-md-4">
          <template v-if="actionMode !== 'view'">
            <FormField :label="$t('repair.outside_wages')" path="outside_wages" :vee-validate="v$">
              <InputNumber v-model="(formValue.outside_wages as any)" inputId="locale-user" :minFractionDigits="2" style="height: 40px" />
            </FormField>
          </template>

          <template v-else>
            <FormField :label="$t('repair.outside_wages')" path="outside_wages" >
              <InputNumber v-model="(formValue.outside_wages as any)" inputId="locale-user" :minFractionDigits="2" style="height: 40px"  disabled/>
            </FormField>
          </template> 
        </div>

        <div class="col-12 col-md-6">
          <template v-if="actionMode !== 'view'">
            <FormField :label="$t('repair.status')" path="repair_status" :vee-validate="v$" >
              <Dropdown
                v-model="formValue.repair_status"
                :options="repairStatusOptions"
                option-label="name"
                option-value="code"
                placeholder="Select Status"
                :filter="false" 
                style="height: 40px"
              />
            </FormField>
          </template>
          <template v-else>
            <FormField :label="$t('repair.status')" path="repair_status" >
              <Dropdown
                v-model="formValue.repair_status"
                :options="repairStatusOptions"
                option-label="name"
                option-value="code"
                placeholder="Select Status"
                :filter="false"
                disabled
                style="height: 40px"
              />
            </FormField>
          </template> 
        </div>

        <div class="col-12 col-md-6">
          <!-- <template v-if="actionMode !== 'view'">
          <FormField :label="$t('repair.result_repair')" :path="(isclose && 'result_repair') || undefined" :vee-validate="v$">
            <Dropdown
              v-model="formValue.result_repair"
              :options="repairResultOption"
              :placeholder="$t('repair.result_repair', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
              :filter="true"
              option-label="name"
              option-value="code"
              style="height: 40px"
              reset-filter-onHide
            />
          </FormField>
          </template>
          <template v-else>
            <FormField :label="$t('assets.result_repair')" :path="(isclose && 'result_repair') || undefined">
              <Dropdown
                v-model="formValue.result_repair"
                :options="repairResultOption"
                :placeholder="$t('assets.result_repair', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                :filter="true"
                option-label="name"
                option-value="code"
                style="height: 40px"
                reset-filter-onHide
                disabled
              />
            </FormField>
          </template> -->
        </div>

        <!-- <div class="col-12 col-md-12">
          <template v-if="actionMode !== 'view'">
            <FormField :label="$t('assets.result_repair_other')" :path="(isother && 'result_repair_other') || undefined" :vee-validate="v$">
              <InputText
                v-model="( formValue.result_repair_other as any )"
                :placeholder="$t('assets.result_repair_other', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                :maxlength="50"
                :disabled="!isother"
              />
            </FormField>
          </template>          
          <template v-else>
            <FormField :label="$t('assets.result_repair_other')" :path="(isother && 'result_repair_other') || undefined" >
              <InputText
                v-model="( formValue.result_repair_other as any )"
                :placeholder="$t('assets.result_repair_other', { pre: $t('cm.selectAll'), suf: $t('cm.allResult') })"
                :maxlength="50"
                disabled
              />
            </FormField> 
          </template>   
        </div>  -->

        <div class="col-12 col-md-6">
          <template v-if="actionMode !== 'view'">
            <FormField :label="$t('repair.budget_year')" path="budget_year" :vee-validate="v$">
              <Calendar
                v-model="formValue.budget_year"
                view="year"
                dateFormat="yy"
                :placeholder="$t('repair.budget_year', { pre: $t('cm.select') })" 
                show-icon
              />
            </FormField>
          </template>          
          <template v-else>
            <FormField :label="$t('repair.budget_year')" path="budget_year" >
              <Calendar
                v-model="formValue.budget_year"
                view="year"
                dateFormat="yy"
                :placeholder="$t('repair.budget_year', { pre: $t('cm.select') })"
                disabled
                show-icon
              />
            </FormField>
          </template>            
        </div>

        <div class="col-12 col-md-6">
          <template v-if="actionMode !== 'view'">
            <FormField :label="$t('repair.accept_date')" :path="(isclose ? '' : 'receive_date')" :vee-validate="v$">
              <Calendar
                v-model="formValue.receive_date"
                :dateFormat="dateFormat"
                show-icon
                :placeholder="$t('repair.accept_date', { pre: $t('cm.select') })"
                showTime
                hourFormat="24"
              />
            </FormField>
          </template>          
          <template v-else>
            <FormField :label="$t('repair.accept_date')" path="receive_date">
              <Calendar
                v-model="formValue.receive_date"
                :dateFormat="dateFormat"
                disabled
                show-icon
                :placeholder="$t('repair.accept_date', { pre: $t('cm.select') })"
                showTime
                hourFormat="24"
              />
            </FormField>

          </template>  
        </div>

        <div class="col-12 col-md-6">
          <template v-if="actionMode !== 'view'">
            <FormField :label="$t('repair.location_date')" path="location_date_time" :vee-validate="v$">
              <Calendar
                v-model="formValue.location_date_time"
                :dateFormat="dateFormat"
                show-icon
                :placeholder="$t('repair.location_date', { pre: $t('cm.select') })"
                showTime
                hourFormat="24"
              />
            </FormField>
          </template>          
          <template v-else>
            <FormField :label="$t('repair.location_date')" path="location_date_time">
              <Calendar
                v-model="formValue.location_date_time"
                :dateFormat="dateFormat"
                show-icon
                :placeholder="$t('repair.location_date', { pre: $t('cm.select') })"
                disabled
                showTime
                hourFormat="24"
              />
            </FormField> 
          </template>          
        </div>

        <div class="col-12 col-md-6">
          <template v-if="actionMode !== 'view'">
            <FormField :label="$t('repair.repair_date')" :path="(isclose && 'repair_date') || undefined" :vee-validate="v$">
              <Calendar
                v-model="formValue.repair_date"
                :dateFormat="dateFormat"
                show-icon
                :placeholder="$t('repair.repair_date', { pre: $t('cm.select') })" 
                showTime
                hourFormat="24"
              />
            </FormField>
          </template>          
          <template v-else>
            <FormField :label="$t('repair.repair_date')" :path="(isclose && 'repair_date') || undefined">
              <Calendar
                v-model="formValue.repair_date"
                :dateFormat="dateFormat"
                show-icon
                :placeholder="$t('repair.repair_date', { pre: $t('cm.select') })"
                disabled
                showTime
                hourFormat="24"
              />
            </FormField>
          </template>          
        </div>
        <!-- New adding -->
        <div class="col-12 col-md-6">
          <FormField :label="$t('repair.request_quotation_date')" path="waiting_quotation">
            <Calendar
              v-model="formValue.waiting_quotation"
              :dateFormat="dateFormat"
              show-icon
              :placeholder="$t('repair.request_quotation_date', { pre: $t('cm.select') })"
              :disabled="actionMode === 'view'"
              showTime
              hourFormat="24"
            />
          </FormField>
        </div>
        <div class="col-12 col-md-6">
          <FormField :label="$t('repair.request_approve_date')" path="request_approve_date">
            <Calendar
              v-model="formValue.request_approve_date"
              :dateFormat="dateFormat"
              show-icon
              :placeholder="$t('repair.request_approve_date', { pre: $t('cm.select') })"
              :disabled="actionMode === 'view'"
              showTime
              hourFormat="24"
            />
          </FormField>
        </div>
        <div class="col-12 col-md-6">
          <FormField :label="$t('repair.request_spare_part_date')" path="receive_spare_part_date">
            <Calendar
              v-model="formValue.receive_spare_part_date"
              :dateFormat="dateFormat"
              show-icon
              :placeholder="$t('repair.request_spare_part_date', { pre: $t('cm.select') })"
              :disabled="actionMode === 'view'"
              showTime
              hourFormat="24"
            />
          </FormField>
        </div>
        <div class="col-12 col-md-6">
          <template v-if="actionMode !== 'view'">
            <FormField :label="$t('repair.complete_date')" :path="(isclose && 'closed_date') || undefined" :vee-validate="v$">
              <Calendar
                v-model="formValue.closed_date"
                :dateFormat="dateFormat"
                show-icon
                :placeholder="$t('repair.complete_date', { pre: $t('cm.select') })"
                showTime
                hourFormat="24"
              />
            </FormField>
          </template>          
          <template v-else>
            <FormField :label="$t('repair.complete_date')" :path="(isclose && 'closed_date') || undefined">
              <Calendar
                v-model="formValue.closed_date"
                :dateFormat="dateFormat"
                show-icon
                :placeholder="$t('repair.complete_date', { pre: $t('cm.select') })"
                disabled
                showTime
                hourFormat="24"
              />
            </FormField>
          </template>            
        </div>
        <!-- New adding -->
        <div class="col-12 col-md-12">
          <FormField :label="$t('repair.repair_remark')" path="repair_remark">
            <Textarea v-model="( formValue.repair_remark as any )" placeholder="Enter Remark" rows="5" :disabled="actionMode === 'view'" />
          </FormField>
        </div>

        <div class="col-12 col-md-12" v-if="actionMode !== 'view'">
          <FormField label="Upload file (Receipt/Billing/Invoice)" path="files">
            <MyFileUpload
              ref="fileUploadImageRef"
              file-type="image"
              :initial-files="mainFileUpload"
              :upload-function="onUploadImage"
              :multiple="false"
              :max-file-limit="1"
              :download-function="assetService.downloadAssetImage"
              accept-files=".jpg,.jpeg,.gif,.png,.pdf"
              :disabled="actionMode === 'view'"
            >
              <template #message>
                <span class="text-danger" style="font-size: 0.8em">** Only one file with maximum upload size 3MB</span>
                <span class="text-danger" style="font-size: 0.8em">* JPG, PNG, GIF, PDF</span>
              </template>
            </MyFileUpload>
          </FormField>
        </div>
      </div>
    </div>
    <template #footer>
      <div class="row pt-4">
        <div class="col-12 d-flex justify-content-end gap-3">
          <Button :label="$t('general.save')" @click.prevent="onClickSave" v-if="actionMode !== 'view'" />
          <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="visible = false" />
        </div>
      </div>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import { useAssetService } from "@/services/asset.service";
import { useUserStore } from "@/stores/user.store";
import { dateTimeNoSeconds, toastMsg, snakeCaseToCapitalCase } from "@/utils";
import { computed, onMounted, ref } from "vue";
import moment from "moment";
import { AssetItemsRepairRecordRequest, AssetItemsSearchRepairResponse } from "@/services/model/asset.model";
import { useDataOptionService } from "@/services/data-options.service";
import { Option } from "@/services/model/common.model";
import { FileItem } from "@/components/content/interface";
import { numberWithComma } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required, requiredIf } from "@vuelidate/validators";
import InputText from "primevue/inputtext";
const dateFormat = "dd/mm/yy";
const toast = toastMsg();
const assetService = useAssetService();
const dataOptionsService = useDataOptionService();
const userStore = useUserStore();

const dataTableRef = ref<typeof MyDataTable | null>(null);
const fileUploadImageRef = ref<typeof MyFileUpload | null>(null);
const repairResultOption = ref<Option[]>([]);
const paginationd = ref({
  page_size: 10,
  page_index: 0,
  total_records: 0,
});

const props = defineProps({
  assetUuid: { type: String, required: true },
});

const emit = defineEmits<{
  (e: "on:save", source: any): void | Promise<void>;
}>();

const visible = ref<boolean>(false);
const actionMode = ref<string | undefined>(undefined);
const formValue = ref<AssetItemsSearchRepairResponse>({});
const mainFileUpload = ref<FileItem[]>([]);
const repairStatusOptions = ref<Option[]>();

const isclose = computed(() => formValue.value.repair_status === "close"  );
const isother = computed(() => {
  const is = formValue.value.result_repair === "other";
  if (!is) {
    formValue.value.result_repair_other = undefined;
  }

  return is ;
});

const role = ref({
  repair_status: { required },
  // repair_cost: { required },
  labor_cost: { required: requiredIf(isclose) },
  spare_parts_cost: { required: requiredIf(isclose) },
  outside_wages: { required: requiredIf(isclose) },

  budget_year: { required },
  receive_date: { required },
  repair_date: { required: requiredIf(isclose) },
  closed_date: { required: requiredIf(isclose) },
  result_repair: { required: requiredIf(isclose) },
  result_repair_other: { required: requiredIf(isother) },
});

// const dynamicRole = computed( ()=> {

//  });

const formRules = computed<ValidationArgs>(() => {
  return role;
});

const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true, $scope: false });

defineExpose({
  search,
});
onMounted(async () => {
  try {
    const [repairStatusOptionRes, repairResultStatusRes] = await Promise.all([
      dataOptionsService.getRepairStatus(),
      dataOptionsService.getRepairResultStatus(),
    ]);
    repairResultOption.value = repairResultStatusRes.data.data;
    repairStatusOptions.value = repairStatusOptionRes.data.data;
  } catch (e) {}
});

async function search() {
  await dataTableRef.value?.search();
}

async function onSearch(criteria: any) {
  try{
    let response = await assetService.searchRepair({ ...criteria, asset_uuid: props.assetUuid });
    return response.data as any; 
  } catch (e) {
    return {data:[]}
    console.log(e)
  }
}

function onChangePage(e) {
  localStorage.setItem("page_size", e.rows);
  localStorage.setItem("page_index", e.page);
}

async function handleEdit(val: AssetItemsSearchRepairResponse, mode: string | undefined) {
  visible.value = true;
  actionMode.value = mode;
  formValue.value = {
    ...val,
    labor_cost: val?.labor_cost || 0,
    spare_parts_cost: val?.spare_parts_cost || 0,
    outside_wages: val?.outside_wages || 0,
    repair_status: val?.repair_status === "new" ? undefined : val?.repair_status,
  };

  formValue.value.repair_date = !!val?.repair_date ? new Date(val?.repair_date) : undefined;
  formValue.value.closed_date = !!val?.closed_date ? new Date(val?.closed_date) : undefined;
  formValue.value.receive_date = !!val?.receive_date ? new Date(val?.receive_date) : undefined;
  formValue.value.location_date_time = !!val?.location_date_time ? new Date(val?.location_date_time) : undefined;
  formValue.value.waiting_quotation = !!val?.waiting_quotation ? new Date(val?.waiting_quotation) : undefined;
  formValue.value.request_approve_date = !!val?.request_approve_date ? new Date(val?.request_approve_date) : undefined;
  formValue.value.receive_spare_part_date = !!val?.receive_spare_part_date ? new Date(val?.receive_spare_part_date) : undefined;
  formValue.value.budget_year = !!val.budget_year ? new Date(String(val.budget_year)) : undefined;
  // const [recordRes] = await Promise.all([
  //     assetService.getRepair( val?.uuid || "" ),
  // ]);

  // console.log( recordRes.data.data );
}

function handleDownloadReport(val: AssetItemsSearchRepairResponse) {
  const { file_uuid } = val;
  void assetService.downloadRepairReport(file_uuid || "").catch((err) => {
    //console.log(err);
  });
}

async function onUploadImage(file: File) {
  return assetService
    .uploadRepairImage(file)
    .then((res) => {
      const { data: f } = res.data as any;
      console.log( f );
      return { file_result: [{ ...f, result: true, uuid: f.file_uuid }] };
    })
    .catch(() => ({ file_result: [{ result: false }] }));
}

async function onClickSave(e: any) {
  const val = formValue.value;
  const file = fileUploadImageRef.value?.getFiles();
  const valid = await v$.value.$validate();
  if (!valid) {
    toast.error("Please fill in required fields.");
    return;
  }

  try {
    const payload = {
      uuid: val.uuid,
      labor_cost: val?.labor_cost || 0,
      spare_parts_cost: val?.spare_parts_cost || 0,
      outside_wages: val?.outside_wages || 0,
      repair_status: val.repair_status,
      repair_remark: val.repair_remark,
      repair_date: !!val.repair_date ? dateTimeNoSeconds(new Date(val.repair_date)) : null,
      closed_date: !!val.closed_date ? dateTimeNoSeconds(new Date(val.closed_date)) : null,
      file_uuid: !!file[0] ? file[0]?.result?.file_result[0]?.uuid : val.file_uuid || null,
      receive_date: !!val.receive_date ? dateTimeNoSeconds(new Date(val.receive_date)) : null,
      location_date_time: !!val.location_date_time ? dateTimeNoSeconds(new Date(val.location_date_time)) : null,
      waiting_quotation: !!val.waiting_quotation ? dateTimeNoSeconds(new Date(val.waiting_quotation)) : null,
      request_approve_date: !!val.request_approve_date ? dateTimeNoSeconds(new Date(val.request_approve_date)) : null,
      receive_spare_part_date: !!val.receive_spare_part_date ? dateTimeNoSeconds(new Date(val.receive_spare_part_date)) : null,
      result_repair: val.result_repair,
      result_repair_other: val.result_repair_other,
      budget_year: (!!val?.budget_year && moment(val.budget_year).format("YYYY")) || null,
    } as AssetItemsRepairRecordRequest;

    assetService
      .updateRecordRepair(payload)
      .then(async (res) => {
        toast.success("update record success."); 
        await search();
        visible.value = false;
        emit("on:save", payload);
      })
      .catch((err) => {
        //console.log(err);
        toast.error("request fail.");
      });
  } catch (err) {
    toast.error("Request Error");
  }
}
</script>

<style lang="scss">
.txt-end {
  text-align: right !important;
  padding-right: 1.3rem !important;

  .p-column-header-content {
    justify-content: end;
  }
}

.p-dialog {
  max-height: calc(95% - 60px) !important;
}

.bn-sub:hover {
  background: var(--primary-color-hover) !important;
  color: #ffffff !important;
  border: 1px solid var(--primary-color-hover) !important;
}
</style>
