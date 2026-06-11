<template>
  <NHealthPage :title="$t('borrow.prepare')" :on-load="onLoad">
    <div class="row p-card p-component">
      <div class="mt-3"></div>
      <h5 class="fw-bold">{{ $t("borrow.request_no", 2) }}</h5>
      <h5>{{ formValue.request_no }}</h5>
      <div class="col-12 col-md-6 mt-2">
        <label class="fw-bold">{{ $t("borrow.reserve_date") }} : &nbsp;&nbsp;</label>
        <span v-format:datetime="formValue.reserve_date" :disabled="true"></span>
      </div>
      <div class="col-12 row mt-2">
        <div class="col-12 col-md-6">
          <h6 class="fw-bold mb-1">{{ $t("borrow.booking_from") }}</h6>
          <span v-format:datetime="formValue.booking_date_from" :disabled="true"></span>
          <!-- <h6 class="fw-bold mb-1">Date From</h6>
          <InputText v-dateFormat="formValue?.booking_date_from"></InputText> -->
        </div>
        <div class="col-12 col-md-6">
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
          <h6 class="fw-bold">{{ $t("borrow.receiver") }}</h6>
          <InputText v-model="formValue.receiver" disabled="true" />
        </div>
        <div class="col-12 col-md-6 mt-2">
          <h6 class="fw-bold">{{ $t("borrow.contract_tel_no") }}</h6>
          <InputText v-model="formValue.contract_tel_no" disabled="true" />
        </div>
        <div class="col-12 col-md-12 mt-2">
          <h6 class="fw-bold">{{ $t("cm.remark") }}</h6>
          <textarea cols="1000" class="col-12 col-md-12" rows="2" v-model="(formValue.booking_remark as string)" disabled="true" />
        </div>
        <div class="col-12 col-md-6 mt-2">
          <h6 class="fw-bold">{{ $t("borrow.brand_name") }}</h6>
          <InputText v-model="formValue.brand_name" disabled="true" />
        </div>
        <div class="col-12 col-md-6 mt-2">
          <h6 class="fw-bold">{{ $t("borrow.model_name") }}</h6>
          <InputText v-model="formValue.model_name" disabled="true" />
        </div>
        <div class="col-12 col-md-6 mt-2">
          <h6 class="fw-bold">{{ $t("borrow.asset_type_name") }}</h6>
          <InputText v-model="formValue.asset_type_name" disabled="true" />
        </div>
        <div class="col-12 col-md-6 mt-2">
          <h6 class="fw-bold">{{ $t("borrow.category_name") }}</h6>
          <InputText v-model="formValue.category_name" disabled="true" />
        </div>

        <div class="col-12 col-md-6 mt-2 justify-content-end">
          <label class="fw-bold">{{ $t("borrow.booking_qty") }}</label>
          <div class="p-inputgroup flex-1">
            <InputText v-model="(formValue.booking_qty as any)" disabled="true" />
          </div>
        </div>
        <div class="col-12 col-md-6 mt-2 justify-content-end">
          <label class="fw-bold">{{ $t("borrow.booking_user") }}</label>
          <div class="p-inputgroup flex-1">
            <InputText v-model="formValue.booking_user" disabled="true" />
          </div>
        </div>
        <div class="col-12">
          <div class="row pt-4">
            <div class="col d-flex justify-content-end gap-3">
              <Button severity="secondary" @click.prevent="onAddMappingAsset" outlined :label="$t('general.add')" />
            </div>
            <h4 class="fw-bold">{{ $t("assets.assets_info") }}</h4>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-12">
        <DataTable :value="assetSelected" tableStyle="min-width: 50rem">
          <Column header="No">
            <template #body="{ index }">
              {{ index + 1 }}
            </template>
          </Column>
          <Column field="asset_type_name" :header="$t('borrow.asset_type_name')"></Column>
          <Column field="category_name" :header="$t('borrow.category_name')"></Column>
          <Column field="brand_name" :header="$t('borrow.brand_name')"></Column>
          <Column field="model_name" :header="$t('borrow.model_name')"></Column>
          <Column field="serial_no" :header="$t('assets.serial_no')"></Column>
          <Column field="asset_code" :header="$t('assets.asset_code')"></Column>
          <Column field="item_no" :header="$t('assets.item_no')"></Column>
          <Column field="asset_id_no" :header="$t('assets.asset_id')"></Column>
          <Column field="" :header="$t('cm.qc_result')">
            <template #body="{ data }">
              <Checkbox v-model="selectedAssetWithQcpass" :inputId="data.asset_id" name="option" :value="data.asset_id"></Checkbox>
            </template>
          </Column>
          <Column field="" :header="$t('cm.action')">
            <template #body="{ data }">
              <Button label="Delete" severity="danger" @click.prevent="onDeleteSelectedAssetWithQcpass(data.asset_id)" />
              <!-- <Checkbox v-model="selectedAssetWithQcpass" :inputId="data.asset_id" name="option" :value="data.asset_id"></Checkbox> -->
            </template>
          </Column>
          <template #footer>{{ $t("assets.total_there_are", { n: assetSelected ? assetSelected.length : 0 }) }}</template>
        </DataTable>

        <FormField :label="$t('cm.reason')" class="mt-2">
          <textarea cols="1000" class="col-12 col-md-12" rows="4" maxlength="1000" v-model="(criteriaValue.reason as string)" />
        </FormField>
        <span>
          <div
            style="text-align: right"
            v-text="criteriaValue.reason?.length == undefined || null ? 0 + '/ 1000' : criteriaValue.reason?.length + '/ 1000'"
          ></div>
        </span>
      </div>
      <div class="row mt-1 mb-3 mt-2">
        <div class="col d-inline-flex justify-content-end gap-3">
          <Button :label="$t('cm.reject')" severity="danger" @click.prevent="onRejectAsset" />
          <Button :label="$t('cm.save')" severity="Save" @click.prevent="onSaveBorrowAsset" />
          <Button :label="$t('cm.cancel')" severity="secondary" outlined @click.prevent="onCancel" />
        </div>
      </div>
    </div>
  </NHealthPage>

  <Dialog
    id="modalConfirmAsset"
    :header="$t('assets.serial_no', { select: $t('cm.select') })"
    v-model:visible="visible"
    modal
    position="top"
    :draggable="false"
    :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    :style="{ width: '75vw', marginTop: '70px' }"
  >
    <TabView id="tabstyle" v-model:activeIndex="active" @click="onChangeTab(active)">
      <TabPanel :header="$t('cm.scan_qr')">
        <div class="row">
          <div class="col-sm-12 col-md-12">
            <div v-if="visibleCamera" class="col-sm-12 col-md-4">
              <p class="decode-result">
                {{ $t("cm.last_result") }}: <b>{{ result }}</b>
              </p>
              <div>
                <!--  <i class="pi pi-times" style="font-size: 1.5rem" @click.prevent="onCloseCamera()"></i>-->
              </div>
              <qrcode-stream :paused="paused" @detect="onDetect" @error="onError" @camera-on="resetValidationState">
                <div v-if="validationSuccess()" class="validation-success">This is a URL</div>
                <div v-if="validationFailure()" class="validation-failure">This is NOT a URL!</div>
                <div v-if="validationPending()" class="validation-pending">Long validation in progress...</div>
              </qrcode-stream>
            </div>
            <div v-else class="col-sm-12 col-md-4">
              <!-- <i class="pi pi-camera" style="font-size: 1.5rem" @click.prevent="onOpenCamera()"></i> -->
            </div>
          </div>
          <span class="fw-bold">{{ $t("cm.list_qr") }}</span>
          <div class="col-12 col-sm-12 mt-2">
            <DataTable ref="dataTableRef" :value="assetNsmartList" :hiddenAllButton="true" dataKey="trans_uuid">
              <Column :header="$t('cm.no')">
                <template #body="{ index }">
                  {{ index + 1 }}
                </template>
              </Column>
              <Column :header="$t('cm.action')">
                <template #body="{ data }">
                  <Button size="small" icon="pi pi-trash" outlined severity="danger" @click.prevent="onActionDeleteAfterScan(data.asset_id)" />
                  <!-- <Button label="Delete" severity="danger" @click.prevent="onActionDeleteAfterScan(data.asset_id)" /> -->
                </template>
              </Column>
              <Column :header="$t('assets.asset_code')" field="asset_code"></Column>
              <Column :header="$t('assets.serial_no')" field="serial_no"></Column>
              <!-- <Column header="Tag" field="tag_name">
                <template #body="{ data }">
                  <div class="d-flex align-items-center gap-2" style="line-height: 1rem" v-if="!!data.tag_name">
                    <Tag :style="{ background: 'var(--secondary-color)' }" v-for="(item, index) in data.tag_id?.split(',')">
                      <span class="text-base">{{ tagGetLabel(item) }}</span>
                    </Tag>
                  </div>
                </template>
              </Column> -->
            </DataTable>
          </div>
          <div class="text-end mt-2">
            <Button :label="$t('general.save')" class="p-button-primary" icon="pi pi-check" @click.prevent="onSaveSerial" />
            <Button :label="$t('general.cancel')" class="p-button-text ms-2" icon="pi pi-times" @click.prevent="onCancelSerial" />
          </div>
        </div>
      </TabPanel>
      <TabPanel :header="$t('cm.manual')">
        <form class="middle form" ref="AddEditForm">
          <div class="col-12">
            <div class="row m-0">
              <div class="col-sm-12 col-md-6">
                <FormField :label="$t('assets.asset_code')">
                  <InputText
                    class="col-12"
                    v-model="criteriaAssetValiableValue.asset_code"
                    :placeholder="$t('assets.asset_code', { select: $t('cm.select') })"
                  />
                </FormField>
              </div>

              <!-- <div class="col-sm-12 col-md-4"></div> -->
              <div class="col-sm-12 col-md-6">
                <FormField :label="$t('assets.serial_no')">
                  <InputText
                    class="col-12"
                    v-model="criteriaAssetValiableValue.serial_no"
                    :placeholder="$t('assets.serial_no', { select: $t('cm.select') })"
                  />
                </FormField>
              </div>
              <div class="col-sm-12 col-md-6">
                <FormField :label="$t('assets.tag')">
                  <InputText
                    class="col-12"
                    v-model="criteriaAssetValiableValue.tag_name"
                    :placeholder="$t('assets.tag', { select: $t('cm.select') })"
                  />
                </FormField>
              </div>
              <div class="col-sm-12 mb-2">
                <div class="mt-2 text-end">
                  <Button :label="$t('general.search')" class="p-button-primary" icon="pi pi-check" @click.prevent="onSearchAssetAvaliable" />
                  <Button :label="$t('general.clear')" class="p-button-text ms-2" icon="pi pi-times" @click.prevent="onClearAssetAvaliable" />
                </div>
              </div>
              <hr class="mt-2" />
              <div class="col-12 mt-2">
                <div class="row mx-0">
                  <div class="col-1"></div>
                  <div class="col-2">
                    <span class="fw-bold">{{ $t("asset.code", 2) }}</span>
                  </div>
                  <div class="col-2">
                    <span class="fw-bold">{{ $t("borrow.brand_name") }}</span>
                  </div>
                  <div class="col-2">
                    <span class="fw-bold">{{ $t("borrow.model_name") }}</span>
                  </div>
                  <div class="col-2">
                    <span class="fw-bold">{{ $t("assets.serial_no") }}</span>
                  </div>
                  <div class="col-1">
                    <span class="fw-bold">{{ $t("assets.asset_id") }}</span>
                  </div>
                  <div class="col-2">
                    <span class="fw-bold">{{ $t("assets.tag") }}</span>
                  </div>
                </div>
              </div>
              <hr />
              <div class="col-12" style="overflow: auto">
                <template v-if="formValueAsssetValiable.length > 0">
                  <div v-for="option of formValueAsssetValiable" :key="formValueAsssetValiable.asset_id" class="row mx-0 mt-2">
                    <div class="col-1 word-wrap">
                      <Checkbox
                        v-model="option.selected"
                        binary
                        :input-id="option.asset_id"
                        @input="() => onChangeSelect(!!option?.selected, option)"
                      />
                    </div>
                    <div class="col-2 word-wrap">
                      <p class="mb-0">{{ option.asset_code }}</p>
                    </div>
                    <div class="col-2 word-wrap">
                      <p class="mb-0">{{ option.brand_name }}</p>
                    </div>
                    <div class="col-2 word-wrap">
                      <p class="mb-0">{{ option.model_name }}</p>
                    </div>
                    <div class="col-2 word-wrap">
                      <p class="mb-0">{{ option.serial_no }}</p>
                    </div>
                    <div class="col-1 word-wrap">
                      <p class="mb-0">{{ option.asset_id_no }}</p>
                    </div>
                    <div class="col-1">
                      <div class="d-flex align-items-center gap-2 flex-wrap" style="line-height: 1rem" v-if="!!option.tag_name">
                        <Tag :style="{ background: 'var(--secondary-color)' }" v-for="(item, index) in option.tag_id?.split(',')">
                          <span class="text-base">{{ tagGetLabel(item) }}</span>
                        </Tag>
                      </div>
                    </div>
                  </div>
                </template>
              </div>
            </div>
            <hr class="mt-2" />
            <div class="mt-3 d-flex justify-content-between">
              <div class="d-flex"></div>
              <div class="text-end">
                <Button :label="$t('general.save')" class="p-button-primary" icon="pi pi-check" @click.prevent="onSaveSerial" />
                <Button :label="$t('general.cancel')" class="p-button-text ms-2" icon="pi pi-times" @click.prevent="onCancelSerial" />
              </div>
            </div>
          </div>
        </form>
      </TabPanel>
    </TabView>
    <!-- <NHealthTabs :tabs="tabs" :default-selected-tab="tabSelected" @change:tab="onChangeTab" />
    {{ selectTab }}
    :: {{ active }}
    <div v-if="selectTab === 'manual'">
    </div>
    <div v-else>
    </div> -->
  </Dialog>

  <Dialog v-model:visible="visibleConfirm" modal header="Reject confirmation!">
    <div class="surface-card border-round shadow-2 p-4">
      <div class="text-900 font-medium mb-2 text-xl">Are you sure!</div>
      <p class="mt-0 mb-4 p-0 line-height-3">Reject Information will be sent email to requestor.</p>
      <div class="text-end">
        <Button class="p-button-primary" @click.prevent="onConFirmRejectAsset" label="Ok"></Button>
        <Button class="p-button-text ms-2" @click.prevent="onCancelConfirm" label="Cancel"></Button>
      </div>
    </div>
  </Dialog>

  <Dialog v-model:visible="visibleConfrimRemove" modal header="Popup">
    <div class="surface-card border-round shadow-2 p-4">
      <div class="text-900 font-medium mb-2 text-xl">Are you sure!</div>
      <p class="mt-0 mb-4 p-0 line-height-3">Data will be lost on this tab.</p>
      <div class="text-end">
        <Button icon="pi pi-check" class="p-button-primary" @click.prevent="onConFirmRemove" label="Ok"></Button>
        <Button icon="pi pi-times" class="p-button-text ms-2" @click.prevent="onCancelRemove" label="Cancel"></Button>
      </div>
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import utils, { toastMsg } from "@/utils";

import { computed, ref } from "vue";
import { ServerPaginationRes } from "@/services/model/common.model";
import MyDataTable from "@/components/content/MyDataTable.vue";
import FormSearch from "@/components/content/FormSearch.vue";
import {
  GetBorrowAssetListReq,
  GetBorrowAssetListRes,
  GetAvaliableAssetRes,
  GetAvaliableAssetReq,
  BorrowTransaction,
  borrowRejectReq,
  GetAvaliableAssetNsmartReq,
} from "@/services/model/borrow-asset.model";
import { decode, encode } from "js-base64";
import { useRoute, useRouter } from "vue-router";
import { useBookingAssetService } from "@/services/borrow-asset.service";
import { useAssetService } from "@/services/asset.service";
import { AssetItem, GetAssetListRes } from "@/services/model/asset.model";
import { Option } from "@/services/model/common.model";
import { useDataOptionService } from "@/services/data-options.service";
import { QrcodeStream } from "vue-qrcode-reader";
import NHealthTabs from "@/components/layout/NHealthTabs.vue";
import TabView from "primevue/tabview";
import TabPanel from "primevue/tabpanel";

const visibleCamera = ref(true);
const formValue = ref<GetBorrowAssetListRes>({});
const toast = toastMsg();
const notification = useNotification();
const route = useRoute();
const router = useRouter();
const bookingService = useBookingAssetService();
const qty = ref<Number>(0);
const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<GetBorrowAssetListReq>({});
const criteriaValueNsmart = ref<GetAvaliableAssetNsmartReq>({});
const stateDt = useStateDataTable("prepare-table");
// const routeParam = ref<(GetBorrowAssetListRes & { id?: string }) | null>(null);
const routeParam = ref<({ trans_uuid: string } & { id?: string }) | null>(null);
const mode = ref<string>(route.params.mode as string);
const visible = ref(false);
const assetService = useAssetService();
const selectedAll = ref({});
const checked = ref(false);
const visibleConfirm = ref(false);
const visibleConfrimRemove = ref(false);
const formValueAsssetValiable = ref<any>([]);
const criteriaAssetValiableValue = ref<GetAvaliableAssetReq>({});
const borrowTransaction = ref<BorrowTransaction>({});
const selectedAssetWithQcpass = ref([]);
const idSelected = ref<string[]>();
const rowSelectedAll = ref<boolean | null>(null);
const assetSelected = ref<any>([]);
const tagsOption = ref<Option[]>([]);
const optionService = useDataOptionService();
const tagGetLabel = (id: any) => tagsOption.value.find((f) => f.code == id)?.name;

const paused = ref(false);
const result = ref<any>(null);
const isValid = ref<any>(null);
const qrScaned = ref<string[]>([]);
const assetNsmartList = ref<any>([]);
const active = ref(0);

const tabs = ref([
  { key: "scan_qrcode", label: "Scan QR" },
  { key: "manual", label: "Manual" },
]);
const selectTab = ref("scan_qrcode");
const lastTab = ref<any>(null);

async function onLoad() {
  const param = route.params.param as string;
  if (route.params.param) {
    const param = route.params.param as string;
    routeParam.value = JSON.parse(decode(param));
  }
  const response = await bookingService.getBorrowById(routeParam.value?.trans_uuid || "");
  if (response.data.data !== null) {
    formValue.value = response?.data?.data;
  }
  if (stateDt.criteria?.value) {
    criteriaValue.value = stateDt.criteria?.value;
  }
  const res = await optionService.getTags();
  tagsOption.value = res.data.data;
}

async function onAddMappingAsset() {
  criteriaAssetValiableValue.value.asset_code = undefined;
  criteriaAssetValiableValue.value.serial_no = undefined;
  criteriaAssetValiableValue.value.tag_name = undefined;
  result.value = null;
  visible.value = true;
  selectTab.value = "scan_qrcode";
  visibleCamera.value = true;

  let arr: any[] = [];
  if (assetSelected.value?.length > 0) {
    assetSelected.value.filter((x: any) => {
      arr.push(x.asset_id);
    });
  }
  let criteriaReq: GetAvaliableAssetReq = {
    trans_uuid: routeParam.value!.trans_uuid,
    asset_code: criteriaAssetValiableValue.value.asset_code,
    serial_no: criteriaAssetValiableValue.value.serial_no,
    tag_name: criteriaAssetValiableValue.value.tag_name,
  };
  const response = await bookingService.getAssetAvaliableList({ ...criteriaReq });
  if (response?.data?.data !== null) {
    formValueAsssetValiable.value = response?.data?.data;
    if (formValueAsssetValiable.value?.length > 0) {
      for (var i = 0; i < arr.length; i++) {
        formValueAsssetValiable.value.splice(
          formValueAsssetValiable.value.findIndex((item) => item.asset_id === arr[i]),
          1
        );
      }
    }
  }
}

async function onSearchAssetAvaliable() {
  let criteriaReq: GetAvaliableAssetReq = {
    trans_uuid: routeParam.value!.trans_uuid,
    asset_code: criteriaAssetValiableValue.value.asset_code,
    serial_no: criteriaAssetValiableValue.value.serial_no,
    tag_name: criteriaAssetValiableValue.value.tag_name,
  };
  let arr: any[] = [];
  if (assetSelected.value?.length > 0) {
    assetSelected.value.filter((x: any) => {
      arr.push(x.asset_id);
    });
  }

  const response = await bookingService.getAssetAvaliableList({ ...criteriaReq });
  if (response?.data?.data !== null) {
    formValueAsssetValiable.value = response?.data?.data;
    if (formValueAsssetValiable.value?.length > 0) {
      for (var i = 0; i < arr.length; i++) {
        var indx = formValueAsssetValiable.value.findIndex((item) => item.asset_id === arr[i]);
        if (indx !== -1) {
          formValueAsssetValiable.value.splice(indx, 1);
        }
      }
    }
  }
}

async function onClearAssetAvaliable() {
  criteriaAssetValiableValue.value.asset_code = undefined;
  criteriaAssetValiableValue.value.serial_no = undefined;
  criteriaAssetValiableValue.value.tag_name = undefined;
  let arr: any[] = [];
  if (assetSelected.value?.length > 0) {
    assetSelected.value.filter((x: any) => {
      arr.push(x.asset_id);
    });
  }
  let criteriaReq: GetAvaliableAssetReq = {
    trans_uuid: routeParam.value!.trans_uuid,
    asset_code: undefined,
    serial_no: undefined,
    tag_name: undefined,
  };
  const response = await bookingService.getAssetAvaliableList({ ...criteriaReq });
  if (response?.data?.data !== null) {
    formValueAsssetValiable.value = response?.data?.data;
    if (formValueAsssetValiable.value?.length > 0) {
      for (var i = 0; i < arr.length; i++) {
        formValueAsssetValiable.value.splice(
          formValueAsssetValiable.value.findIndex((item) => item.asset_id === arr[i]),
          1
        );
      }
    }
  }
}

function onSaveSerial() {
  //assetSelected.value = [];
  if (active.value === 0) {
    for (var i = 0; i < assetNsmartList.value.length; i++) {
      if (assetSelected.value.length >= (formValue.value?.booking_qty || 0)) {
        toast.error("Cannot add Asset more than booking Qty!");
      } else {
        assetSelected.value.push({
          asset_id: assetNsmartList.value[i]?.["asset_id"],
          asset_code: assetNsmartList.value[i]?.["asset_code"],
          serial_no: assetNsmartList.value[i]?.["serial_no"],
          brand_name: assetNsmartList.value[i]?.["brand_name"],
          model_name: assetNsmartList.value[i]?.["model_name"],
          qc_pass: "pass",
          asset_type_name: assetNsmartList.value[i]?.["asset_type_name"],
          item_no: assetNsmartList.value[i]?.["item_no"],
          category_name: assetNsmartList.value[i]?.["category_name"],
          type: "scan_qrcode",
        });
      }
    }
  } else {
    if (formValueAsssetValiable.value.length > 0) {
      if (assetSelected.value.length >= (formValue.value?.booking_qty || 0)) {
        toast.error("Cannot add Asset more than booking Qty!");
        return false;
      }
      for (var i = 0; i < formValueAsssetValiable.value.length; i++) {
        if (formValueAsssetValiable.value[i]?.["selected"] === true) {
          if (assetSelected.value.length >= (formValue.value?.booking_qty || 0)) {
            toast.error("Cannot add Asset more than booking Qty!");
          } else {
            assetSelected.value.push({
              asset_id: formValueAsssetValiable.value[i]?.["asset_id"],
              asset_code: formValueAsssetValiable.value[i]?.["asset_code"],
              serial_no: formValueAsssetValiable.value[i]?.["serial_no"],
              brand_name: formValueAsssetValiable.value[i]?.["brand_name"],
              model_name: formValueAsssetValiable.value[i]?.["model_name"],
              qc_pass: "pass",
              asset_type_name: formValueAsssetValiable.value[i]?.["asset_type_name"],
              item_no: formValueAsssetValiable.value[i]?.["item_no"],
              category_name: formValueAsssetValiable.value[i]?.["category_name"],
              asset_id_no: formValueAsssetValiable.value[i]?.["asset_id_no"],
              type: "manual",
            });
          }
        }
      }
    }
  }

  if (assetSelected.value.length > (formValue.value?.booking_qty || 0)) {
    toast.error("Cannot add Asset more than booking Qty!");
  } else {
    visible.value = false;
  }
}

function onChangeSelect(checked: boolean, id: any) {}

async function onDeleteSelectedAssetWithQcpass(id: number) {
  const indexOfObject = assetSelected.value.findIndex((object) => {
    return object.asset_id === id;
  });

  if (indexOfObject !== -1) {
    assetSelected.value.splice(indexOfObject, 1);
    selectedAssetWithQcpass.value.splice(indexOfObject, 1);
    assetNsmartList.value.splice(indexOfObject, 1);
  }
}

function onCancelSerial() {
  visible.value = false;
}

function onCancel() {
  void router.push({ name: "lessor-borrow-follow" });
}

function onOpenCamera() {
  visibleCamera.value = true;
}

function onCloseCamera() {
  visibleCamera.value = true;
}

function onChangeTab(key: string | number) {
  if (active.value === 0) {
    active.value = 0;
    for (var i = 0; i < formValueAsssetValiable.value.length; i++) {
      if (formValueAsssetValiable.value[i]?.["selected"] === true) {
        visibleConfrimRemove.value = true;
      }
    }
  } else {
    active.value = 1;
    if (assetNsmartList?.value?.length > 0) {
      visibleConfrimRemove.value = true;
    } else {
      visibleConfrimRemove.value = false;
    }
  }
}

function onChangeTabNew(key: string) {
  if (key === "scan_qrcode") {
    selectTab.value = "scan_qrcode";
  } else {
    selectTab.value = "manual";
  }
}

function onConFirmRemove() {
  assetNsmartList.value = [];
  assetSelected.value = [];
  visibleConfrimRemove.value = false;
  result.value = null;
  onClearAssetAvaliable();
}

async function onActionDeleteAfterScan(id: number) {
  const indexOfObject = assetNsmartList.value.findIndex((object) => {
    return object.asset_id === id;
  });

  if (indexOfObject !== -1) {
    assetNsmartList.value.splice(indexOfObject, 1);
  }
}

function onCancelRemove() {
  if (active.value === 1) {
    active.value = 0;
  } else {
    active.value = 1;
  }
  visibleConfrimRemove.value = false;
}

async function onRejectAsset() {
  visibleConfirm.value = true;
}

async function search(params: any): Promise<ServerPaginationRes<any>> {
  return assetNsmartList;
}

async function onConFirmRejectAsset() {
  if (criteriaValue.value.reason === null || criteriaValue.value.reason === "" || criteriaValue.value.reason === undefined) {
    toast.error("Please add Reason");
  } else {
    let criteriaReq: borrowRejectReq = {
      trans_uuid: routeParam.value!.trans_uuid,
      delivery_reason: criteriaValue.value.reason,
    };
    var respons = await bookingService.updateProcessReject(criteriaReq);
    toast.success("update data successfully");
    onCancel();
    visibleConfirm.value = false;
  }
}

function onCancelConfirm() {
  visibleConfirm.value = false;
}

async function onSaveBorrowAsset() {
  if (assetSelected.value?.length === 0) {
    toast.error("Please add Asset");
  } else if (assetSelected.value?.length !== selectedAssetWithQcpass.value?.length) {
    toast.error("Please Select QC Result or add Asset");
  } else if (selectedAssetWithQcpass.value?.length > (formValue.value?.booking_qty || 0)) {
    toast.error("Cannot add Asset more than booking Qty!");
  } else if (
    selectedAssetWithQcpass.value?.length < (formValue.value?.booking_qty || 0) &&
    (criteriaValue.value.reason === undefined || criteriaValue.value.reason === null || criteriaValue.value.reason === "")
  ) {
    toast.error("Please Add reason");
  } else {
    let criteriaReq: BorrowTransaction = {
      trans_uuid: routeParam.value!.trans_uuid,
      assets: assetSelected.value,
      delivery_reason: criteriaValue.value.reason,
    };
    try {
      await bookingService.updateProcessPrepare(criteriaReq);
      toast.success("update data successfully");
      onCancel();
    } catch (err) {
      notification.error({ error: err });
    }
  }
}

async function onDetect([firstDetectedCode]) {
  result.value = firstDetectedCode.rawValue;
  paused.value = true;
  await timeout(3000);
  isValid.value = result.value.startsWith("http");

  if (paused.value) {
    if (!qrScaned.value.includes(result.value)) {
      let code = getCode(result.value);
      const idx = formValueAsssetValiable.value.findIndex((f) => f.nsmart_item_code == code);
    }
  }
  await timeout(2000);
  paused.value = false;
}

function onError() {}
function resetValidationState() {
  isValid.value = undefined;
}

function timeout(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function validationSuccess() {
  return isValid.value === true;
}

function validationFailure() {
  return isValid.value === false;
}

function validationPending() {
  return isValid.value === undefined && paused.value;
}

async function getCode(uri: string) {
  let criteriaReq: GetAvaliableAssetNsmartReq = {
    request_no: formValue.value.request_no,
    value_scan: uri,
  };
  try {
    const response = await bookingService.getValueBeforeValidated({ ...criteriaReq });
    const { data } = response.data;

    if (!data?.nsmart_item_code && !data?.item_no) {
      utils.swalMsg.error("Data Not found", () => {});
      return null;
    }

    if (!!data?.nsmart_item_code && !assetNsmartList.value.find((d) => d.nsmart_item_code == data?.nsmart_item_code)) {
      assetNsmartList.value.push(data);
      toast.success(`${data?.nsmart_item_code} scan success`);
    } else if (!!data?.item_no && !assetNsmartList.value.find((d) => d.item_no == data?.item_no)) {
      assetNsmartList.value.push(data);
      toast.success(`${data?.nsmart_item_code} scan success`);
    } else {
      utils.swalMsg.error("Data Duplicate", () => {});
    }

    return data?.nsmart_item_code;
  } catch (err) {
    notification.error({ error: err });
    throw new Error("error");
  }
}
</script>
<style lang="scss" scoped>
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
.word-wrap {
  word-wrap: break-word;
}
// #modalConfirmAsset {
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
// }
</style>
