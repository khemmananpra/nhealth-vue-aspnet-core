<template>
  <NHealthPage :title="$t('borrow.receive')" :on-load="onLoad">
    <div class="row p-card p-component">
      <h4 class="mt-1 fw-bold">{{ $t('assets.assets_info') }}</h4>
      <div class="col">
        <Card>
          <template #content>
            <MyDataTable ref="dataTableRef" :search-function="search" :initial-pagination="stateDt.pagination?.value" :hiddenAllButton="true">
              <Column :header="$t('borrow.asset_type_name')" field="asset_type_name"></Column>
              <Column :header="$t('borrow.category_name')" field="category_name"></Column>
              <Column :header="$t('borrow.brand_name')" field="brand_name"></Column>
              <Column :header="$t('borrow.model_name')" field="model_name"></Column>
              <Column :header="$t('assets.serial_no')" field="serial_no"></Column>
              <Column :header="$t('assets.asset_code')" field="asset_code"></Column>
              <Column :header="$t('assets.asset_id')" field="asset_id"></Column>
            </MyDataTable>
          </template>
        </Card>
      </div>
      <div class="col-12 row mt-2">
        <div class="col-6">
          <label class="fw-bold">{{$t('borrow.delivery_qty')}}</label>
          <div class="p-inputgroup flex-1">
            <InputText v-model="(formValue.delivery_qty as any)" disabled="true" />
            <span class="mt-2 fw-bold text-center px-2"> {{$t('cm.unit')}}</span>
          </div>
        </div>
        <div class="col-6">
          <label class="fw-bold">{{$t('borrow.booking_qty')}}</label>
          <div class="p-inputgroup flex-1">
            <InputText v-model="(formValue.booking_qty as any)" disabled="true" />
            <span class="mt-2 fw-bold text-center px-2"> {{$t('cm.unit')}}</span>
          </div>
        </div>
        <div class="col-12 col-md-12">
          <FormField :label="$t('cm.reason')">
            <textarea cols="1000" class="col-12 col-md-12" rows="4" v-model="(formValue.delivery_reason as any)" disabled="true" />
          </FormField>
        </div>
      </div>
      <hr />

      <div class="col-12 row mt-2">
        <div class="mt-3"></div>
        <h5 class="fw-bold">{{ $t('borrow.request_no', 2) }}</h5>
        <h5>{{ formValue.request_no }}</h5>
        <div class="col-12 row mt-2">
          <div class="col-12 col-md-6">
            <h6 class="fw-bold mb-1">{{$t('borrow.booking_from')}}</h6>
            <span v-format:datetime="formValue.booking_date_from" :disabled="true"></span>
            <!-- <h6 class="fw-bold mb-1">Date From</h6>
          <InputText v-dateFormat="formValue?.booking_date_from"></InputText> -->
          </div>
          <div class="col-12 col-md-6">
            <h6 class="fw-bold mb-1">{{$t('borrow.booking_to')}}</h6>
            <span v-format:datetime="formValue.booking_date_to" :disabled="true"></span>
            <!-- <h6 class="fw-bold mb-1">Date From</h6>
          <InputText v-dateFormat="formValue?.booking_date_from"></InputText> -->
          </div>
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold">{{ $t('cm.department_name') }}</h6>
            <InputText disabled="true" v-model="formValue.department_name" />
          </div>
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold">{{ $t('cm.sub_department_name') }}</h6>
            <InputText v-model="formValue.sub_department_name" disabled="true" />
          </div>
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold">{{$t('borrow.receiver')}}</h6>
            <InputText v-model="formValue.receiver" disabled="true" />
          </div>
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold">{{$t('borrow.contract_tel_no')}}</h6>
            <InputText v-model="formValue.contract_tel_no" disabled="true" />
          </div>
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold">{{$t('borrow.prepare_by')}}</h6>
            <InputText v-model="formValue.updated_by" disabled="true" />
          </div>
          <div class="col-12 col-md-12 mt-2">
            <h6 class="fw-bold">{{$t('cm.remark')}}</h6>
            <textarea cols="1000" class="col-12 col-md-12" rows="2" v-model="(formValue.booking_remark as any)" disabled="true" />
          </div>
        </div>
        <hr class="mt-3" />
        <div class="col-12" id="modalConfirmAsset">
          <div class="row pt-4">
            <p>{{$t('cm.signature_of', {msg:$t('borrow.delivery')})}}</p>
          </div>
          <TabView id="tabstyle" v-model:activeIndex="active" @click="onChangeTab(active)">
            <TabPanel :header="$t('cm.default')">
              <div class="row" v-if="!!signImage">
                <img :src="'data:image/png;base64,' + signImage" />
                <div class="col-12 col-sm-12 col d-inline-flex justify-content-center gap-3">
                  <span class="fw-bold">{{ $t('cm.qc_result') }}</span>
                  : <span class="text-success">{{ $t('cm.pass') }}</span>
                </div>
                <button class="p-button p-component p-button-danger col-sm-2" @click.prevent="onClearSignDelivery">Clear</button>
              </div>
              <div class="" v-else>
                <VueSignaturePad id="signature" height="100px" ref="signaturePadRef" :options="options" />
                <div class="row">
                  <div class="col-12 col-sm-12 col d-inline-flex justify-content-center gap-3">
                    <span class="fw-bold">{{ $t('cm.qc_result') }}</span>
                    : <span class="text-success">{{ $t('cm.pass') }}</span>
                  </div>
                </div>
                <div class="buttons col d-inline-flex justify-content-left">
                  <button class="p-button p-component p-button-danger" @click.prevent="onClearSignDelivery">{{$t('general.clear')}}</button>
                  <button class="p-button p-component p-button-primary" @click.prevent="saveSignDelivery">{{$t('general.save')}}</button>
                </div>
              </div>
            </TabPanel>
            <TabPanel :header="$t('cm.draw')">
              <div class="row" v-if="!!signImageDrawNew">
                <img :src="'data:image/png;base64,' + signImageDrawNew" />
                <div class="col-12 col-sm-12 col d-inline-flex justify-content-center gap-3">
                  <span class="fw-bold">{{ $t('cm.qc_result') }}</span>
                  : <span class="text-success">{{ $t('cm.pass') }}</span>
                </div>
                <button class="p-button p-component p-button-danger col-sm-2" @click.prevent="onClearSignDrawNew">{{$t('general.clear')}}</button>
              </div>
              <div class="" v-else>
                <VueSignaturePad id="signature3" height="100px" ref="signaturePadRefDrawNew" :options="options" />
                <div class="row">
                  <div class="col-12 col-sm-12 col d-inline-flex justify-content-center gap-3">
                    <span class="fw-bold">{{ $t('cm.qc_result') }}</span>
                    : <span class="text-success">{{ $t('cm.pass') }}</span>
                  </div>
                </div>
                <div class="buttons col d-inline-flex justify-content-left">
                  <button class="p-button p-component p-button-danger" @click.prevent="onClearSignDrawNew">{{$t('general.clear')}}</button>
                  <button class="p-button p-component p-button-primary" @click.prevent="saveSignDeliveryDrawNew">{{$t('general.save')}}</button>
                </div>
              </div>
            </TabPanel>
          </TabView>
        </div>
        <div class="col-12">
          <div class="row pt-4">
            <p>{{$t('cm.signature_of', {msg:$t('borrow.receive')})}}</p>
          </div>
          <div class="container row" v-if="!!signImageReceive">
            <img :src="'data:image/png;base64,' + signImageReceive" />
            <div class="col-12 col-sm-12 col d-inline-flex justify-content-center gap-3">
              <span class="fw-bold">{{ $t('cm.qc_result') }}</span>
              : <span class="text-success">{{ $t('cm.pass') }}</span>
            </div>
            <button class="p-button p-component p-button-danger col-sm-2" @click.prevent="onClearSignReceive">{{$t('general.clear')}}</button>
          </div>
          <div class="container" v-else>
            <VueSignaturePad id="signature2" height="100px" ref="signaturePadRefReceive" :options="options" />
            <div class="row">
              <div class="col-12 col d-inline-flex justify-content-center gap-3">
                <span class="fw-bold">{{ $t('cm.qc_result') }}</span>
                : <span class="text-success">{{ $t('cm.pass') }}</span>
              </div>
            </div>
            <div class="buttons col d-inline-flex justify-content-left">
              <button class="p-button p-component p-button-danger" @click.prevent="onClearSignReceive">{{$t('general.clear')}}</button>
              <button class="p-button p-component p-button-primary" @click.prevent="saveSignReceive">{{$t('general.save')}}</button>
            </div>
          </div>
        </div>
      </div>
      <hr class="mt-2" />
      <div class="row mt-2 mb-3">
        <div class="col d-inline-flex justify-content-end gap-3">
          <Button :label="$t('general.save')" severity="Save" @click.prevent="onSaveBorrowAsset" />
          <Button :label="$t('general.cancel')" severity="secondary" outlined @click.prevent="onCancel" />
        </div>
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { ref } from "vue";
import { useUserService } from "@/services/user.service";
import { GetBuildingListReq, Building } from "@/services/model/building.model";
import { ServerPaginationRes } from "@/services/model/common.model";
import MyDataTable from "@/components/content/MyDataTable.vue";
import FormSearch from "@/components/content/FormSearch.vue";
import { VueSignaturePad } from "vue-signature-pad";
import { decode, encode } from "js-base64";
import { useRoute, useRouter } from "vue-router";
import { useBookingAssetService } from "@/services/borrow-asset.service";
import {
  GetBorrowAssetListReq,
  GetBorrowAssetListRes,
  GetAvaliableAssetRes,
  GetAvaliableAssetReq,
  BorrowTransaction,
  borrowReceiveReq,
} from "@/services/model/borrow-asset.model";
import TabView from "primevue/tabview";
import TabPanel from "primevue/tabpanel";

const toast = toastMsg();
const notification = useNotification();
const userService = useUserService();
const route = useRoute();
const router = useRouter();
const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<GetBuildingListReq>({});
const stateDt = useStateDataTable("delivery");
const signaturePadRef = ref<any>(null);
const signaturePadRefReceive = ref<any>(null);
const signaturePadRefDrawNew = ref<any>(null);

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
const signImageDrawNew = ref(null);

const active = ref(1);

async function onLoad() {
  const param = route.params.param as string;
  if (route.params.param) {
    const param = route.params.param as string;
    routeParam.value = JSON.parse(decode(param));
    // formValue.value = routeParam.value;
  }
  // console.log(routeParam.value!.trans_uuid, "tran_uuid");
  const response = await bookingService.getBorrowById(routeParam.value!.trans_uuid);
  formValue.value = response.data.data;
  var responseSignature = await userService.getUserSignature();
  // console.log(responseSignature?.data?.data.signature, "responseSignature");
  if (responseSignature?.data?.data?.signature !== null && responseSignature?.data?.data?.signature !== "") {
    signImage.value = responseSignature?.data?.data.signature;
  } else {
    signImage.value = null;
  }

  if (stateDt.criteria?.value) {
    criteriaValue.value = stateDt.criteria?.value;
  }
  active.value = 1;
}

async function search(params: any): Promise<ServerPaginationRes<any>> {
  const response = (await bookingService.getBorrowDetailById(routeParam.value!.trans_uuid)) as any;
  if (response.data.data[0].receive_signature !== null && response.data.data[0].receive_signature !== "") {
    signImageReceive.value = response.data.data[0].receive_signature;
  } else {
    signImageReceive.value = null;
  }

  stateDt!.updateLastSearch(params, criteriaValue.value);
  active.value = 0;
  return response.data;
}

async function clear() {
  criteriaValue.value.building_name = "";
  await dataTableRef.value?.search();
}
function onCancel() {
  void router.push({ name: "lessor-borrow-follow" });
}

function onClearSignDelivery() {
  signaturePadRef.value?.clearSignature();
  signImage.value = null;
}

async function onSaveBorrowAsset() {
  //0 Default Signature
  //1 Draw New Signature
  if (active.value === 1) {
    if (signImageDrawNew.value === null || signImageDrawNew.value === undefined) {
      toast.warning("Please Input Signature of delivery ");
    } else {
      signImage.value = signImageDrawNew.value;
    }
  }

  if (signImage.value === null || signImage.value === undefined || signImage.value === undefined) {
    toast.warning("Please Input Signature of delivery ");
  } else if (signImageReceive.value === null || signImageReceive.value === undefined || signImageReceive.value === undefined) {
    toast.warning("Please Input Signature of Receive ");
  } else {
    let criteriaReq: borrowReceiveReq = {
      trans_uuid: routeParam.value!.trans_uuid,
      delivery_signature: signImage.value,
      receive_signature: signImageReceive.value,
    };

    try {
      var respons = await bookingService.updateProcessReceive(criteriaReq);
      toast.success("update data successfully");
      onCancel();
    } catch (err) {
      notification.error({ error: err });
    }
  }
}

function onClearSignDrawNew() {
  signaturePadRefDrawNew.value?.clearSignature();
  signImageDrawNew.value = null;
}
function saveSignDeliveryDrawNew() {
  if (signaturePadRefDrawNew.value && signaturePadRefDrawNew.value.saveSignature) {
    const { isEmpty, data } = signaturePadRefDrawNew.value?.saveSignature();
    if (!isEmpty) {
      const regex = /data:.*base64,/;
      var removeBase64 = data.replace(regex, "");
      // console.log(removeBase64, "removeBase64");
      signImageDrawNew.value = removeBase64;
    }
  } else {
    console.error("VueSignaturePad or saveSignature method is not available.");
  }
}
function saveSignDelivery() {
  if (signaturePadRef.value && signaturePadRef.value.saveSignature) {
    const { isEmpty, data } = signaturePadRef.value?.saveSignature();
    // console.log(isEmpty, "saveSignDelivery");
    // console.log(data, "datasaveSignDelivery");
    if (!isEmpty) {
      const regex = /data:.*base64,/;
      var removeBase64 = data.replace(regex, "");
      // console.log(removeBase64, "removeBase64");
      signImage.value = removeBase64;
    }
    // signImage.value = data;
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

function onChangeTab(key: number) {
  if (active.value === 0) {
    active.value = 0;
  } else {
    active.value = 1;
  }
}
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
