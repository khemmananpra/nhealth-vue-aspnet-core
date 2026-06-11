<template>
  <NHealthPage :title="$t('borrow.return')" :on-load="onLoad">
    <div class="row p-card p-component">
      <div class="col-12 d-flex">
        <div class="col-3 d-flex flex-grow-auto py-3 align-items-end">
          <h4 class="m-0 fw-bold" style="font-size: clamp(0.9rem, 1.13vw, 1.554rem)">{{ $t("assets.assets_info") }}</h4>
        </div>
        <div class="col-6 d-flex flex-grow-auto py-3 align-items-end px-2">
          <Card class="w-100" v-if="showScan" style="box-shadow: none !important; border: 1px solid rgb(227 227 227); border-radius: 0px !important">
            <template #header>
              <div class="col-12 d-flex p-3 border-bottom">
                <div class="w-50 d-flex align-items-center">
                  <span class="h5 m-0">{{ $t("cm.scan_qr") }}</span>
                </div>
                <div class="w-50 d-flex justify-content-end">
                  <Button
                    class="border-0 rounded-0"
                    icon="pi pi-times"
                    severity="primary"
                    aria-label="Cancel"
                    style="height: 2.3rem; width: 2.3rem"
                    @click="destroy"
                  />
                </div>
              </div>
            </template>
            <template #content>
              <div class="w-100">
                <qrcode-stream :paused="paused" @camera-on="onCameraOn" @detect="onDetect" @error="onError" :track="paintOutline" v-if="!destroyed">
                  <div class="loading-indicator text-center" v-if="loading">Loading...</div>

                  <div v-if="validationPending" class="validation-pending">Long validation in progress...</div>

                  <div v-if="validationFailure" class="validation-failure">{{ messageResult }}</div>

                  <div v-if="validationSuccess" class="validation-success">{{ messageResult }}</div>
                </qrcode-stream>
              </div>
            </template>
            <template #footer>
              <div class="col-12 d-flex pt-3 border-top">
                <div class="w-100 d-flex align-items-center gap-3 flex-wrap">
                  <span class="m-0" style="font-size: clamp(0.8rem, 0.7vw, 1.75rem)">{{ $t("cm.qrcode") }} :</span>
                  <span class="m-0 flex-grow-1" style="font-size: clamp(0.8rem, 0.7vw, 1.75rem)">{{ result }}</span>
                </div>
              </div>
            </template>
          </Card>
        </div>
        <div class="col-3 d-flex flex-grow-auto py-3 align-items-end">
          <div class="w-100 d-flex justify-content-end">
            <Button type="button" @click="onScanQr" :disabled="showScan">
              <div class="d-flex gap-2 align-items-center">
                <i class="pi pi-camera"></i>
                <span class="d-none d-lg-block">{{ $t("cm.scan_qr") }}</span>
              </div>
            </Button>
          </div>
        </div>
      </div>
      <div class="col">
        <MyDataTable
          ref="dataTableRef"
          :search-function="search"
          :initial-pagination="stateDt.pagination?.value"
          :hiddenAllButton="true"
          dataKey="trans_detail_uuid"
        >
          <Column :header="$t('cm.no')">
            <template #body="{ index }">
              {{ index + 1 }}
            </template>
          </Column>
          <Column :header="$t('cm.status')" field="status_detail">
            <template #body="{ data }">
              <span v-if="data.status_detail === 'receive'">Waiting return</span>
              <span v-else-if="data.status_detail === 'returned'"> Returned</span>
              <span v-else-if="data.status_detail === 'change_due_date'"> Change Due Date</span>
              <span v-else> {{ data.status_detail }}</span>
            </template>
          </Column>
          <Column :header="$t('borrow.brand_name')" field="brand_name"></Column>
          <Column :header="$t('borrow.model_name')" field="model_name"></Column>
          <Column :header="$t('assets.serial_no')" field="serial_no"></Column>
          <Column :header="$t('assets.asset_code')" field="asset_code"></Column>
          <Column :header="$t('assets.asset_id')" field="asset_id"></Column>
          <Column :header="$t('borrow.verify')" field="">
            <template #body="{ data }">
              <Checkbox
                v-if="data.status_detail === 'receive'"
                v-model="data.selected"
                binary
                :input-id="`return-${data.trans_detail_uuid}`"
                @input="() => onChangeSelect(!!data.selected, data)"
              />
            </template>
          </Column>
          <Column :header="$t('borrow.due_date')" field="">
            <template #body="{ data }">
              <div @click.prevent="onChangeDueDate(data)" v-if="data.status_detail !== 'returned'">
                <span class="text-primary">{{ $t("cm.change") }}</span>
              </div>
            </template>
          </Column>
          <Column :header="$t('general.history')" field="">
            <template #body="{ data }">
              <div v-if="!!data.return_reason" @click.prevent="onShowReasonDetail(data)">
                <span class="text-primary">{{ $t("cm.detail") }}</span>
              </div>
            </template>
          </Column>
        </MyDataTable>
        <!-- </template> -->
        <!-- </Card> -->
      </div>
      <div class="col-12 row mt-2">
        <div class="col-6">
          <label class="fw-bold">{{ $t("borrow.delivery_qty") }}</label>
          <InputNumber v-model="formValue.delivery_qty" :min="0" :disabled="true" />
        </div>
        <div class="col-6">
          <label class="fw-bold">{{ $t("borrow.return_qty") }}</label>
          <InputNumber v-model="formValue.return_qty" :min="0" :disabled="true" />
        </div>
      </div>
      <hr class="mt-3" />

      <div class="col-12 row mt-2">
        <div class="mt-3"></div>
        <h5 class="fw-bold">{{ $t("borrow.request_no", 2) }}</h5>
        <h5>{{ formValue.request_no }}</h5>
        <div class="col-12 row mt-2">
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold mb-1">{{ $t("borrow.booking_from") }}</h6>
            <span v-format:datetime="formValue.booking_date_from" :disabled="true"></span>
            <!-- <h6 class="fw-bold mb-1">Date From</h6>
          <InputText v-dateFormat="formValue?.booking_date_from"></InputText> -->
          </div>
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold mb-1">{{ $t("borrow.booking_to") }}</h6>
            <span v-format:datetime="formValue.booking_date_to" :disabled="true"></span>
            <!-- <h6 class="fw-bold mb-1">Date From</h6>
          <InputText v-dateFormat="formValue?.booking_date_from"></InputText> -->
          </div>
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold">{{ $t("cm.department_name") }}</h6>
            <InputText disabled="true" v-model="formValue.department_name" />
          </div>
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold">{{ $t("cm.sub_department_name") }}</h6>
            <InputText v-model="formValue.sub_department_name" disabled="true" />
          </div>
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold">{{ $t("general.receiver") }}</h6>
            <InputText v-model="formValue.receiver" disabled="true" />
          </div>
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold">{{ $t("register.tel_no") }}</h6>
            <InputText v-model="formValue.contract_tel_no" disabled="true" />
          </div>
          <div class="col-12 col-md-12 mt-2">
            <h6 class="fw-bold">{{ $t("cm.remark") }}</h6>
            <textarea cols="1000" class="col-12 col-md-12" rows="2" v-model="(formValue.booking_remark as string)" disabled="true" />
          </div>
        </div>
        <hr class="mt-3" />
        <div class="col-12" id="modalConfirmAsset">
          <div class="row pt-4">
            <h6>{{ $t("cm.signature_of", { msg: $t("borrow.warehouse") }) }}</h6>
          </div>
          <TabView id="tabstyle" v-model:activeIndex="active" @click="onChangeTab(active)">
            <TabPanel :header="$t('cm.default')">
              <div class="container row" v-if="!!signImage">
                <img :src="'data:image/png;base64,' + signImage" />
                <div class="col-12 col-sm-12 mt-1 col d-inline-flex justify-content-center gap-3">
                  <span class="fw-bold">{{ $t("cm.qc_result") }}</span>
                  : <span class="text-success">{{ $t("cm.pass") }}</span>
                </div>
                <button class="p-button p-component p-button-danger col-sm-2" @click.prevent="onClearSignDelivery">{{ $t("general.clear") }}</button>
              </div>
              <div class="container" v-else>
                <VueSignaturePad id="signature" height="100px" ref="signaturePadRef" :options="options" />
                <div class="row">
                  <div class="col-12 col-sm-12 mt-1 d-inline-flex justify-content-center gap-3">
                    <span class="fw-bold">{{ $t("cm.qc_result") }}</span>
                    : <span class="text-success">{{ $t("cm.pass") }}</span>
                  </div>
                </div>
                <div class="buttons col d-inline-flex justify-content-left">
                  <button class="p-button p-component p-button-danger" @click.prevent="onClearSignDelivery">{{ $t("general.clear") }}</button>
                  <button class="p-button p-component p-button-primary" @click.prevent="saveSignDelivery">{{ $t("general.save") }}</button>
                </div>
              </div>
            </TabPanel>
            <TabPanel :header="$t('cm.draw')">
              <div class="container row" v-if="!!signImageDeliveryDrawNew">
                <img :src="'data:image/png;base64,' + signImageDeliveryDrawNew" />
                <div class="col-12 col-sm-12 col d-inline-flex justify-content-center gap-3">
                  <span class="fw-bold">{{ $t("cm.qc_result") }}</span>
                  : <span class="text-success">{{ $t("cm.pass") }}</span>
                </div>
                <button class="p-button p-component p-button-danger col-sm-2" @click.prevent="onClearSignDeliveryDrawNew">
                  {{ $t("general.clear") }}
                </button>
              </div>
              <div class="container" v-else>
                <VueSignaturePad id="signature3" height="100px" ref="signaturePadRefDeliveryDrawNew" :options="options" />
                <div class="row">
                  <div class="col-12 col-sm-12 mt-1 d-inline-flex justify-content-center gap-3">
                    <span class="fw-bold">{{ $t("cm.qc_result") }}</span>
                    : <span class="text-success">{{ $t("cm.pass") }}</span>
                  </div>
                </div>
                <div class="buttons col d-inline-flex justify-content-left">
                  <button class="p-button p-component p-button-danger" @click.prevent="onClearSignDeliveryDrawNew">{{ $t("general.clear") }}</button>
                  <button class="p-button p-component p-button-primary" @click.prevent="saveSignDeliveryDrawNew">{{ $t("general.save") }}</button>
                </div>
              </div>
            </TabPanel>
          </TabView>
        </div>
        <div class="col-12">
          <div class="row pt-4">
            <h6>{{ $t("cm.signature_of", { msg: $t("borrow.return") }) }}</h6>
          </div>
          <div class="container row" v-if="!!signImageReceive">
            <img :src="'data:image/png;base64,' + signImageReceive" />
            <div class="col-12 col-sm-12 mt-1 col d-inline-flex justify-content-center gap-3">
              <span class="fw-bold">{{ $t("cm.qc_result") }}</span>
              : <span class="text-success">{{ $t("cm.pass") }}</span>
            </div>
            <button class="p-button p-component p-button-danger col-sm-2" @click.prevent="onClearSignReceive">{{ $t("general.clear") }}</button>
          </div>
          <div class="container" v-else>
            <VueSignaturePad id="signature2" height="100px" ref="signaturePadRefReceive" :options="options" />
            <div class="row">
              <div class="col-12 col-sm-12 mt-1 d-inline-flex justify-content-center gap-3">
                <span class="fw-bold">{{ $t("cm.qc_result") }}</span>
                : <span class="text-success">{{ $t("cm.pass") }}</span>
              </div>
            </div>
            <div class="buttons col d-inline-flex justify-content-left">
              <!-- <button class="p-button p-component p-button-danger" @click.prevent="undo">Undo</button> -->
              <button class="p-button p-component p-button-danger" @click.prevent="onClearSignReceive">{{ $t("general.clear") }}</button>
              <button class="p-button p-component p-button-primary" @click.prevent="saveSignReceive">{{ $t("general.save") }}</button>
            </div>
          </div>
        </div>
      </div>
      <hr class="mt-3" />
      <div class="row mt-3 mb-3">
        <div class="col d-inline-flex justify-content-end gap-3">
          <Button severity="Save" label="Save" @click.prevent="onSaveBorrowAsset" />
          <Button label="Cancel" severity="secondary" outlined @click.prevent="onCancel" />
        </div>
      </div>
    </div>
  </NHealthPage>

  <Dialog id="modalConfirmDueDate" header="Popup" v-model:visible="visibleDueDate" modal style="display: inline-grid">
    <form class="middle form" ref="AddEditForm">
      <div class="col-12">
        <div class="row m-0">
          <div class="col-sm-12 col-md-5">
            <FormField :label="$t('cm.dateTimeFrom')">
              <Calendar
                v-model="resultValue.booking_date_from"
                showIcon
                showTime
                dateFormat="dd/mm/yy"
                hourFormat="24"
                :disabled="true"
                :placeholder="$t('cm.dateTimeFrom', { select: $t('cm.enter') })"
              />
            </FormField>
          </div>
          <div class="col-sm-12 col-md-5">
            <FormField :label="$t('cm.dateTimeTo')">
              <Calendar
                v-model="resultValue.booking_date_to"
                showIcon
                showTime
                :minDate="currentDate || undefined"
                dateFormat="dd/mm/yy"
                hourFormat="24"
                type="datetime-local"
                :placeholder="$t('cm.dateTimeTo', { select: $t('cm.enter') })"
              />
            </FormField>
          </div>
          <div class="col-sm-12 col-md-2">
            <div class="mt-4">
              <Button :label="$t('cm.reset')" severity="secondary" outlined @click.prevent="onResetDueDate" />
            </div>
          </div>
          <div class="col-sm-12 col-md-12">
            <FormField :label="$t('cm.remark')">
              <textarea cols="50" rows="4" v-model="(resultValue.return_reason as string)" />
            </FormField>
          </div>
        </div>
        <hr class="mt-2" />
        <div class="mt-3 d-flex justify-content-between">
          <div class="d-flex"></div>
          <!-- Count : {{ selectedPermission.length }} -->
          <div class="text-end">
            <Button :label="$t('general.save')" class="p-button-primary" icon="pi pi-check" @click.prevent="onSaveChangeDueDate" />
            <Button :label="$t('general.cancel')" class="p-button-text ms-2" icon="pi pi-times" @click.prevent="onCancelChangeDueDate" />
          </div>
        </div>
      </div>
    </form>
  </Dialog>

  <Dialog :header="$t('general.remark')" v-model:visible="remark_detail_visible" modal class="col-sm-12 col-md-6" style="display: inline-grid">
    <!-- href="/serviceportal/assets/view/eyJpZCI6ImMwZjUxOTg5LTkwNGYtNDk0ZC05ZDIzLWEwYzIxZjI2YmI1MyJ9" -->
    <div class="col-12">
      <Card>
        <template #content>
          <MyDataTable ref="dataTableReasonRef" :search-function="searchHistory" dataKey="id" :hiddenAllButton="true">
            <Column :header="$t('cm.dateTimeFrom')" field="change_date_from">
              <template #body="{ data }">
                <span v-format:datetime="data.change_date_from"></span>
              </template>
            </Column>
            <Column :header="$t('cm.dateTimeTo')" field="change_date_to">
              <template #body="{ data }">
                <span v-format:datetime="data.change_date_to"></span>
              </template>
            </Column>
            <Column :header="$t('general.remark')" field="remark"></Column>
            <Column :header="$t('general.master.updated_date')" field="updated_date">
              <template #body="{ data }">
                <span v-format:datetime="data.updated_date"></span>
              </template>
            </Column>
            <Column :header="$t('general.master.updated_by')" field="updated_by"></Column>
          </MyDataTable>
        </template>
      </Card>
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import utils, { toastMsg } from "@/utils";
import { computed, nextTick, ref } from "vue";
import { useBuildingService } from "@/services/building.service";
import { GetBuildingListReq, Building } from "@/services/model/building.model";
import { ServerPaginationRes } from "@/services/model/common.model";
import MyDataTable from "@/components/content/MyDataTable.vue";
import FormSearch from "@/components/content/FormSearch.vue";
import { VueSignaturePad } from "vue-signature-pad";
import { decode, encode } from "js-base64";
import { useRoute, useRouter } from "vue-router";
import { useBookingAssetService } from "@/services/borrow-asset.service";
import { useUserService } from "@/services/user.service";
import {
  GetBorrowAssetListReq,
  GetBorrowAssetListRes,
  GetAvaliableAssetRes,
  GetAvaliableAssetReq,
  BorrowTransaction,
  borrowReceiveReq,
  borrowReturnReq,
  BorrowDelayCriteriaRequest,
  GetAvaliableAssetNsmartReq,
  BorrowDelayResponse,
} from "@/services/model/borrow-asset.model";
import { QrcodeStream } from "vue-qrcode-reader";
import moment from "moment";
import TabView from "primevue/tabview";
import TabPanel from "primevue/tabpanel";

const cacheSearchOverview = ref<any[] | null>(null);
const selectedAssetWithQcPass = ref([]);
const userService = useUserService();
const toast = toastMsg();
const notification = useNotification();
const buildingService = useBuildingService();
const route = useRoute();
const router = useRouter();
const dataTableRef = ref<typeof MyDataTable | null>(null);
const dataTableReasonRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<GetBuildingListReq>({});
const stateDt = useStateDataTable("return");
const signaturePadRef = ref<any>(null);
const signaturePadRefReceive = ref<any>(null);
const signaturePadRefDeliveryDrawNew = ref<any>(null);

// const routeParam = ref<(GetBorrowAssetListRes & { id?: string }) | null>(null);
const routeParam = ref<({ trans_uuid: string } & { id?: string }) | null>(null);
const mode = ref<string>(route.params.mode as string);
const options = {
  penColor: "#0036FD",
};
const formValue = ref<GetBorrowAssetListRes>({});
const bookingService = useBookingAssetService();
const signImage = ref(null);
const signImageReceive = ref(null);
const signImageDeliveryDrawNew = ref(null);

const idSelected = ref<string[]>();
const detail_remark = ref(null);
const visibleDueDate = ref(false);
const indexOfReturn = ref<number>(0);
const datetime12h = ref();
const datetime24h = ref();
const returnValue = ref<GetBorrowAssetListRes[]>([]);
const resultValue = ref<GetBorrowAssetListRes>({});
const mainValue = ref<GetBorrowAssetListRes>({});
const remark_detail_visible = ref(false);
const currentDate = new Date();
const active = ref(1);

/** QR Scan setting parameter */

const showScan = ref<boolean>(false);
const loading = ref<boolean>(true);
const destroyed = ref<boolean>(true);

const paused = ref<boolean>(false);
const isValid = ref<boolean | undefined>(undefined);

const result = ref<string | undefined>(undefined);

const messageResult = ref<string>("");

const validationPending = computed(() => {
  return isValid.value === undefined && paused.value;
});

const validationSuccess = computed(() => isValid.value === true);
const validationFailure = computed(() => isValid.value === false);

/** End QR Scan setting parameter */

/** Borrow Delay (For History) */

const historyCriteria = ref<BorrowDelayCriteriaRequest>({});
const historySource = ref<BorrowDelayResponse[]>([]);

/** End Borrow Delay (For History)*/

async function onLoad() {
  const param = route.params.param as string;
  if (route.params.param) {
    const param = route.params.param as string;
    routeParam.value = JSON.parse(decode(param));
    formValue.value = routeParam.value as GetBorrowAssetListRes;
  }
  const response = await bookingService.getBorrowById(routeParam.value?.trans_uuid || "");
  formValue.value = response.data.data;
  if (stateDt.criteria) {
    criteriaValue.value = stateDt.criteria as any;
  }

  var responseSignature = await userService.getUserSignature();
  // console.log(responseSignature?.data?.data.signature, "responseSignature");
  if (responseSignature?.data?.data?.signature !== null && responseSignature?.data?.data?.signature !== "") {
    signImage.value = responseSignature?.data?.data.signature;
  } else {
    signImage.value = null;
  }
  active.value = 1;
}

async function search(params: any): Promise<ServerPaginationRes<any>> {
  const response = await bookingService.getBorrowDetailById(routeParam.value?.trans_uuid || "");
  returnValue.value = response.data.data as any;
  //console.log(returnValue.value, "returnValue.value");
  mainValue.value = JSON.parse(JSON.stringify(response.data.data));
  stateDt!.updateLastSearch(params, criteriaValue.value);
  active.value = 0;
  return response.data as any;
}

async function searchHistory(params: any) {
  const response = await bookingService.getBorrowHistory(historyCriteria.value);
  historySource.value = response.data.data;
  return response.data;
}

async function clear() {
  criteriaValue.value.building_name = "";
  await dataTableRef.value?.search();
}
function onCancel() {
  // void router.push({ name: "lessor-borrow-follow" });
  void router.back();
}
function onClearSignDeliveryDrawNew() {
  signaturePadRefDeliveryDrawNew.value?.clearSignature();
  signImageDeliveryDrawNew.value = null;
}
function saveSignDeliveryDrawNew() {
  if (signaturePadRefDeliveryDrawNew.value && signaturePadRefDeliveryDrawNew.value.saveSignature) {
    const { isEmpty, data } = signaturePadRefDeliveryDrawNew.value?.saveSignature();
    if (!isEmpty) {
      const regex = /data:.*base64,/;
      var removeBase64 = data.replace(regex, "");
      // console.log(removeBase64, "removeBase64");
      signImageDeliveryDrawNew.value = removeBase64;
    }
  } else {
    console.error("VueSignaturePad or saveSignature method is not available.");
  }
}

function onClearSignDelivery() {
  signaturePadRef.value?.clearSignature();
  signImage.value = null;
}

function saveSignDelivery() {
  if (signaturePadRef.value && signaturePadRef.value.saveSignature) {
    const { isEmpty, data } = signaturePadRef.value?.saveSignature();
    if (!isEmpty) {
      const regex = /data:.*base64,/;
      var removeBase64 = data.replace(regex, "");
      // console.log(removeBase64, "removeBase64");
      signImage.value = removeBase64;
    }
  } else {
    console.error("VueSignaturePad or saveSignature method is not available.");
  }
}
function onClearSignReceive() {
  signaturePadRefReceive.value?.clearSignature();
  signImageReceive.value = null;
}

function saveSignReceive() {
  if (signaturePadRefReceive.value && signaturePadRefReceive.value.saveSignature) {
    const { isEmpty, data } = signaturePadRefReceive.value?.saveSignature();
    if (!isEmpty) {
      const regex = /data:.*base64,/;
      var removeBase64 = data.replace(regex, "");
      // console.log(removeBase64, "removeBase64");
      signImageReceive.value = removeBase64;
    }
  } else {
    console.error("VueSignaturePad or saveSignature method is not available.");
  }
}

function onSaveChangeDueDate() {
  if (resultValue.value.return_reason === null || resultValue.value.return_reason === undefined || resultValue.value.return_reason === "") {
    toast.warning("Please add remark reason");
  } else if (resultValue.value.booking_date_to === null || resultValue.value.booking_date_to === undefined) {
    toast.warning("Please add Date To");
  } else {
    //check date now equa date to
    // Convert the selected date-time to a Date object
    const selectedDateTime = new Date(resultValue.value.booking_date_to);
    const selectedDate = new Date(selectedDateTime.getFullYear(), selectedDateTime.getMonth(), selectedDateTime.getDate());
    // Get the current date
    const currentDate = new Date();
    const currentDateOnly = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());

    // Compare the dates
    if (selectedDate > currentDateOnly) {
      // console.log("Selected date is in the future.");
      returnValue.value[indexOfReturn.value]["booking_date_to"] = new Date(resultValue.value.booking_date_to);
      returnValue.value[indexOfReturn.value]["status_detail"] = "change_due_date";
      returnValue.value[indexOfReturn.value]["return_reason"] = resultValue.value.return_reason;
    } else if (selectedDate < currentDateOnly) {
      // console.log("Selected date is in the past.");
      toast.warning("Please Check Date To not in the past");
      return false;
    } else {
      // console.log("Selected date is today.");
      returnValue.value[indexOfReturn.value]["booking_date_to"] = new Date(resultValue.value.booking_date_to);
      returnValue.value[indexOfReturn.value]["status_detail"] = "receive";
      returnValue.value[indexOfReturn.value]["return_reason"] = resultValue.value.return_reason;
    }

    // returnValue.value[indexOfReturn.value]["booking_date_to"] = new Date(resultValue.value.booking_date_to);
    // returnValue.value[indexOfReturn.value]["status_detail"] = "change_due_date";
    // returnValue.value[indexOfReturn.value]["return_reason"] = resultValue.value.return_reason;

    visibleDueDate.value = false;
  }
}

function onCancelChangeDueDate() {
  visibleDueDate.value = false;
}

async function onResetDueDate() {
  //await dataTableRef.value.search();
  returnValue.value[indexOfReturn.value]["booking_date_to"] = new Date(mainValue.value[indexOfReturn.value]["booking_date_to"]);
  returnValue.value[indexOfReturn.value]["status_detail"] = mainValue.value[indexOfReturn.value]["status_detail"];
  returnValue.value[indexOfReturn.value]["return_reason"] = mainValue.value[indexOfReturn.value]["return_reason"];
  visibleDueDate.value = false;
}

function onChangeDueDate(data: any) {
  resultValue.value.booking_date_to = null;
  resultValue.value.booking_date_from = null;
  resultValue.value.status = null;
  resultValue.value.return_reason = data.return_reason;

  indexOfReturn.value = returnValue.value.findIndex((object) => {
    return object.trans_detail_uuid === data.trans_detail_uuid;
  });
  resultValue.value.booking_date_from = new Date(returnValue.value[indexOfReturn.value]["booking_date_from"] || moment().format("DD/MM/YY")); // moment(returnValue.value[indexOfReturn.value]["booking_date_from"]).format("DD/MM/YY");
  resultValue.value.booking_date_to = new Date(data.booking_date_to); //moment(returnValue.value[indexOfReturn.value]["booking_date_to"]).format("DD/MM/YY HH:mm");
  visibleDueDate.value = true;
}

function onChangeSelect(checked: boolean, id: any) {
  //console.log(checked, id);
  if (checked) {
    //appendIdSelected(id);
  } else {
    //removeIdSelected(id);
  }
}

async function onSaveBorrowAsset() {
  let criteriaReq: borrowReceiveReq = {
    trans_uuid: routeParam.value!.trans_uuid,
  };
  const objResult: object[] = [];
  const countChangeDueDate: string[] = [];

  returnValue.value.forEach((element) => {
    if (element.status_detail === "receive" && element.selected !== undefined && element.selected !== false) {
      objResult.push({
        status: element.status_detail,
        trans_detail_uuid: element.trans_detail_uuid,
        return_reason: element.return_reason,
        booking_date_to: element.booking_date_to,
        return_verification: element.selected ? "{{ $t('cm.pass') }}" : "fail",
      });
    } else if (element.status_detail === "change_due_date") {
      objResult.push({
        status: element.status_detail,
        trans_detail_uuid: element.trans_detail_uuid,
        return_reason: element.return_reason,
        booking_date_to: element.booking_date_to,
      });
      countChangeDueDate.push("change_due_date");
    } else if (element.status_detail === "returned") {
      objResult.push({
        status: "returned",
        trans_detail_uuid: element.trans_detail_uuid,
        return_reason: element.return_reason,
        booking_date_to: element.booking_date_to,
      });
    }
  });
  //console.log(objResult, "obj");
  // console.log(objResult["length"], "objresultlegnth");
  // console.log(returnValue.value.length, "length");
  // console.log(objResult["length"], "length");
  var set = returnValue.value;
  const countNotReceive = set.filter((obj) => obj.status_detail !== "receive" && obj.status_detail !== "returned").length;
  const countAllReceive = set.filter((obj) => obj.status_detail === "receive").length;
  // console.log(countAllReceive, "countAllReceive");
  // console.log(countNotReceive, "countNotReceive");
  // console.log(returnValue.value.length, "returnValue");
  // console.log(countChangeDueDate.length, "countChangeDueDate");

  if (active.value === 1) {
    if (signImageDeliveryDrawNew.value === null || signImageDeliveryDrawNew.value === undefined) {
      toast.warning("Please Input Signature of warehouse ");
      return false;
    } else {
      signImage.value = signImageDeliveryDrawNew.value;
    }
  }

  if (objResult["length"] === undefined || objResult["length"] < returnValue.value.length) {
    toast.warning("Please Verify Asset or Change Due Date All");
    return false;
  } else if (objResult["length"] === returnValue.value.length) {
    let criteriaReturnReq: borrowReturnReq = {
      trans_uuid: routeParam.value!.trans_uuid,
      return_signature: signImageReceive.value,
      warehouse_signature: signImage.value,
      borrow_trans_details_return: objResult,
    };
    if (signImage.value === null || signImage.value === undefined || signImage.value === "") {
      toast.warning("Please Input Signature of warehouse ");
      return false;
    } else if (signImageReceive.value === null || signImageReceive.value === undefined || signImageReceive.value === "") {
      if (countAllReceive > 0) {
        toast.warning("Please Input Signature of return ");
        return false;
      } else if (countNotReceive === countChangeDueDate.length && countAllReceive !== returnValue.value.length) {
      } else {
        toast.warning("Please Input Signature of return ");
        return false;
      }
    }

    try {
      var respons = await bookingService.updateProcessReturn(criteriaReturnReq);
      toast.success("update data successfully");
      onCancel();
    } catch (err) {
      notification.error({ error: err });
    }
  }
}

async function onShowReasonDetail(data: any) {
  remark_detail_visible.value = true;
  detail_remark.value = data.return_reason;
  const { asset_uuid, trans_detail_uuid } = data;

  historyCriteria.value = { asset_uuid, trans_detail_uuid };

  await dataTableReasonRef.value?.search();

  // const response = await bookingService.getBorrowHistory({ ...criteriaReq });
}

/** Scan QR function hendle */

async function onScanQr() {
  await nextTick();
  destroyed.value = false;
  loading.value = true;
  showScan.value = true;
}

function onCameraOn() {
  loading.value = false;
  resetValidationState();
}

async function destroy() {
  destroyed.value = true;
  await nextTick();
  // destroyed.value = false;
  loading.value = true;
  showScan.value = false;
  result.value = undefined;
}

function onError() {
  console.error;
}

function resetValidationState() {
  isValid.value = undefined;
}

async function onDetect([firstDetectedCode]) {
  messageResult.value = "";
  isValid.value = undefined;
  paused.value = true;
  await timeout(1000);
  result.value = firstDetectedCode.rawValue;

  const code = await getCode(result.value || "");
  try {
    if (!!code) {
      let idx1 = returnValue.value?.findIndex((f) => f.nsmart_item_code == code);
      let idx2 = returnValue.value?.findIndex((f) => f.item_no == code);
      if (idx1 < 0 && idx2 < 0) {
        isValid.value = false;
        // messageResult.value = "Data Duplicate";
        messageResult.value = "Data not found";
      } else {
        returnValue.value[idx1 < 0 ? idx2 : idx1].selected = true;
        isValid.value = true;
        messageResult.value = `${code} scan success`;
      }
    } else {
      isValid.value = false;
      messageResult.value = "Data not found";
      //utils.swalMsg.error("Data not found", () => {});
    }
  } catch (err) {
    messageResult.value = "Validate fail";
    notification.error({ error: err });
  }
  // returnValue.value[0].selected = true;
  // pretend it's taking really long
  // await timeout(3000)
  // isValid.value = result.value?.startsWith('http')

  // some more delay, so users have time to read the message
  await timeout(800);
  paused.value = false;
}

function timeout(ms: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function paintOutline(detectedCodes: any, ctx: any) {
  for (const detectedCode of detectedCodes) {
    const [firstPoint, ...otherPoints] = detectedCode.cornerPoints;
    ctx.strokeStyle = "red";
    ctx.beginPath();
    ctx.moveTo(firstPoint.x, firstPoint.y);
    for (const { x, y } of otherPoints) {
      ctx.lineTo(x, y);
    }
    ctx.lineTo(firstPoint.x, firstPoint.y);
    ctx.closePath();
    ctx.stroke();
  }
}

async function getCode(uri: string) {
  let criteriaReq: GetAvaliableAssetNsmartReq = {
    request_no: formValue.value.request_no,
    value_scan: uri,
  };
  try {
    const response = await bookingService.getNotAvailableAssetWithQR({ ...criteriaReq });
    const { data } = response.data;

    if (!!data?.nsmart_item_code) {
      toast.success(`${data?.nsmart_item_code} scan success`);
      return data?.nsmart_item_code;
    } else if (!!data?.item_no) {
      toast.success(`${data?.item_no} scan success`);
      return data?.item_no;
    } else {
      utils.swalMsg.error("Data Not found", () => {});
      // throw new Error("Data Duplicate");
    }
  } catch (err) {
    notification.error({ error: err });
    // throw new Error("error");
  }

  return null;
}

function onChangeTab(key: number) {
  if (active.value === 0) {
    active.value = 0;
  } else {
    active.value = 1;
  }
}

/** End Scan QR function hendle */
</script>

<style lang="scss" scoped>
#signature {
  border: double 3px transparent;
  border-radius: 5px;
  background-image: linear-gradient(white, white), radial-gradient(circle at top left, #4bc5e8, #9f6274);
  background-origin: border-box;
  background-clip: content-box, border-box;
}
#signature2 {
  border: double 3px transparent;
  border-radius: 5px;
  background-image: linear-gradient(white, white), radial-gradient(circle at top left, #4bc5e8, #9f6274);
  background-origin: border-box;
  background-clip: content-box, border-box;
}
#signature3 {
  border: double 3px transparent;
  border-radius: 5px;
  background-image: linear-gradient(white, white), radial-gradient(circle at top left, #4bc5e8, #9f6274);
  background-origin: border-box;
  background-clip: content-box, border-box;
}

.buttons {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-top: 8px;
}

:global(#modalConfirmAsset .p-highlight) {
  color: #343a40 !important;
  border-bottom: 4px solid var(--primary-color) !important;
}
:global(#modalConfirmAsset .p-tabview .p-tabview-nav li .p-tabview-nav-link:not(.p-disabled):focus) {
  outline: 0 none;
  outline-offset: 0;
  box-shadow: none !important;
}
:global(#modalConfirmAsset .p-tabview .p-tabview-nav li.p-highlight .p-tabview-nav-link) {
  background-color: #ffffff !important;
  color: #343a40 !important;
  top: 1px;
}
</style>

<style scoped>
.validation-success,
.validation-failure,
.validation-pending {
  position: absolute;
  width: 100%;
  height: 100%;

  background-color: rgba(255, 255, 255, 0.8);
  padding: 10px;
  text-align: center;
  font-weight: bold;
  font-size: 1.4rem;
  color: black;

  display: flex;
  flex-flow: column nowrap;
  justify-content: center;
}
.validation-success {
  color: green;
}
.validation-failure {
  color: red;
}
</style>
