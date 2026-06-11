<template>
  <NHealthPage :title="$t('cm.detail')" :on-load="onLoad">
    <span class="text-capitalize">{{ $t(`borrow.${mode}`) }}</span>

    <div class="row p-card p-component" v-if="mode === 'returned'">
      <h4 class="mt-1 fw-bold">{{$t('assets.assets_info')}}</h4>
      <div class="col">
        <Card>
          <template #content>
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
              <Column :header="$t('borrow.booking_from')" field="booking_date_from">
                <template #body="{ data }">
                  <span v-format:datetime="data.booking_date_from"></span>
                </template>
              </Column>
              <Column :header="$t('borrow.booking_to')" field="booking_date_to">
                <template #body="{ data }">
                  <span v-format:datetime="data.booking_date_to"></span>
                </template>
              </Column>
              <Column :header="$t('borrow.ret_date')" field="ret_date">
                <template #body="{ data }">
                  <span v-format:datetime="data.ret_date"></span>
                </template>
              </Column>
              <Column :header="$t('cm.reason')" field="">
                <template #body="{ data }">
                  <div v-if="!!data.return_reason" @click.prevent="onShowReasonDetail(data)">
                    <span class="text-primary">{{$t('cm.detail')}}</span>
                  </div>
                </template>
              </Column>
            </MyDataTable>
          </template>
        </Card>
      </div>
      <div class="col-12 row mt-2">
        <div class="col-6">
          <label class="fw-bold">{{ $t('borrow.delivery_qty') }}</label>
          <InputText v-model="(formValue.delivery_qty as any)" :min="0" :disabled="true" />
        </div>
        <div class="col-6">
          <label class="fw-bold">{{ $t('borrow.return_qty') }}</label>
          <InputNumber v-model="formValue.return_qty" :min="0" :disabled="true" />
        </div>
      </div>
      <hr class="mt-3" />

      <div class="col-12 row mt-2">
        <div class="mt-3"></div>
        <h5 class="fw-bold">{{ $t('borrow.request_no', 2) }}</h5>
        <h5>{{ formValue.request_no }}</h5>
        <div class="col-12 row mt-2">
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold mb-1">{{$t('cm.dateTimeFrom')}}</h6>
            <span v-format:datetime="formValue.booking_date_from" :disabled="true"></span>
          </div>
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold mb-1">{{$t('cm.dateTimeTo')}}</h6>
            <span v-format:datetime="formValue.booking_date_to" :disabled="true"></span>
          </div>
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold">{{$t('cm.department_name')}}</h6>
            <InputText disabled="true" v-model="formValue.department_name" />
          </div>
          <div class="col-12 col-md-6 mt-2">
            <h6 class="fw-bold">{{$t('cm.sub_department_name')}}</h6>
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
          <div class="col-12 col-md-12 mt-2">
            <h6 class="fw-bold">{{$t('cm.remark')}}</h6>
            <textarea cols="1000" class="col-12 col-md-12" rows="2" v-model="(formValue.booking_remark as any)" disabled="true" />
          </div>
        </div>
        <hr class="mt-3" />
        <div class="col-12">
          <div class="row pt-4">
            <h6>{{$t('cm.signature_of', {msg:$t('borrow.warehouse')})}}</h6>
          </div>
          <div class="container row" v-if="!!signImage">
            <!-- <img :src="signImage" /> -->
            <img :src="'data:image/png;base64,' + signImage" />
            <div class="col-12 col-sm-12 mt-1 col d-inline-flex justify-content-center gap-3">
              <span class="fw-bold">{{ $t('cm.qc_result') }}</span>
              : <span class="text-success">{{ $t('cm.pass') }}</span>
            </div>
          </div>
          <div class="container" v-else>
            <VueSignaturePad id="signature" height="100px" ref="signaturePadRef" :options="options" />
            <div class="row">
              <div class="col-12 col-sm-12 mt-1 d-inline-flex justify-content-center gap-3">
                <span class="fw-bold">{{ $t('cm.qc_result') }}</span>
                : <span class="text-success">{{ $t('cm.pass') }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="col-12">
          <div class="row pt-4">
            <h6>{{$t('cm.signature_of', {msg:$t('borrow.return')})}}</h6>
          </div>
          <div class="container row" v-if="!!signImageReceive">
            <img :src="'data:image/png;base64,' + signImageReceive" />
            <div class="col-12 col-sm-12 col d-inline-flex justify-content-center gap-3">
              <span class="fw-bold">{{ $t('cm.qc_result') }}</span>
              : <span class="text-success">{{ $t('cm.pass') }}</span>
            </div>
          </div>
          <div class="container" v-else>
            <VueSignaturePad id="signature2" height="100px" ref="signaturePadRefReceive" :options="options" />
            <div class="row">
              <div class="col-12 col d-inline-flex justify-content-center gap-3">
                <span class="fw-bold">{{ $t('cm.qc_result') }}</span>
                : <span class="text-success">{{ $t('cm.pass') }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="row mt-1 mb-3">
        <div class="col d-inline-flex justify-content-end gap-3">
          <Button :label="$t('general.cancel')" severity="secondary" outlined @click.prevent="onCancel" />
        </div>
      </div>
    </div>

    <div class="row p-card p-component" v-else>
      <div class="mt-3"></div>
      <h5 class="fw-bold">{{$t('borrow.request_no', 2)}}</h5>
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
          <h6 class="fw-bold">{{$t('cm.department_name')}}</h6>
          <InputText disabled="true" v-model="formValue.department_name" />
        </div>
        <div class="col-12 col-md-6 mt-2">
          <h6 class="fw-bold">{{$t('cm.sub_department_name')}}</h6>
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
        <div class="col-12 col-md-12 mt-2">
          <h6 class="fw-bold">{{$t('cm.remark')}}</h6>
          <textarea cols="1000" class="col-12 col-md-12" rows="2" v-model="(formValue.booking_remark as any)" disabled="true" />
        </div>
        <div class="col-12 col-md-6 mt-2">
          <h6 class="fw-bold">{{ $t('borrow.brand_name') }}</h6>
          <InputText v-model="formValue.brand_name" disabled="true" />
        </div>
        <div class="col-12 col-md-6 mt-2">
          <h6 class="fw-bold">{{ $t('borrow.model_name') }}</h6>
          <InputText v-model="formValue.model_name" disabled="true" />
        </div>
        <div class="col-12 col-md-6 mt-2 justify-content-end">
          <label class="fw-bold">{{ $t('borrow.booking_qty', 2) }}</label>
          <div class="p-inputgroup flex-1">
            <InputText v-model="(formValue.booking_qty as any)" disabled="true" />
          </div>
        </div>
      </div>
      <div class="col-12 col-md-12">
        <FormField :label="$t('cm.reason')" class="mt-2">
          <textarea cols="1000" class="col-12 col-md-12" :disabled="true" rows="4" v-model="(formValue.delivery_reason as any)" />
        </FormField>
      </div>
      <div class="row mt-1 mb-3 mt-2">
        <div class="col d-inline-flex justify-content-end gap-3">
          <Button :label="$t('general.cancel')" severity="secondary" outlined @click.prevent="onCancel" />
        </div>
      </div>
    </div>
  </NHealthPage>
  
  <Dialog 
    :header="$t('cm.remark')" 
    v-model:visible="remark_detail_visible" modal 
    :draggable="false"
    :breakpoints="{ '1199px': '30vw', '575px': '90vw' }"
    position="top"
    :style="{ minWidth:'300px', marginTop: '70px' }"
  >
    <!-- href="/serviceportal/assets/view/eyJpZCI6ImMwZjUxOTg5LTkwNGYtNDk0ZC05ZDIzLWEwYzIxZjI2YmI1MyJ9" -->
    <div class="col">
      <Card>
        <template #content>
          <div class="container-xl container-fluid">
            <div class="row">
              <div class="col-12">
                <p>{{ detail_remark }}</p>
              </div>
              <!-- order date -->
            </div>
          </div>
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
// const routeParam = ref<(GetBorrowAssetListRes & { id?: string }) | null>(null);
const routeParam = ref<({trans_uuid:string} & { id?: string }) | null>(null);
const mode = ref<string>(route.params.mode as string);
const options = {
  penColor: "#0036FD",
};
const formValue = ref<GetBorrowAssetListRes>({});
const bookingService = useBookingAssetService();
const signImage = ref(null);
const signImageReceive = ref(null);
const returnValue = ref<GetBorrowAssetListRes>({});
const resultValue = ref<GetBorrowAssetListRes>({});
const mainValue = ref<GetBorrowAssetListRes>({});
const detail_remark = ref(null);
const remark_detail_visible = ref(false);

async function onLoad() {
  const param = route.params.param as string;
  mode.value;
  if (route.params.param) {
    const param = route.params.param as string;
    routeParam.value = JSON.parse(decode(param));
    // formValue.value = routeParam.value;
  }
  // console.log(routeParam.value!.trans_uuid, "tran_uuid");
  const response = await bookingService.getBorrowById(routeParam.value!.trans_uuid);
  // console.log(response.data.data, "response");
  formValue.value = response.data.data;
  var responseSignature = await userService.getUserSignature();
  // console.log(responseSignature?.data?.data.signature, "responseSignature");
  if (responseSignature?.data?.data?.signature !== null && responseSignature?.data?.data?.signature !== "") {
    signImage.value = responseSignature?.data?.data.signature;
  } else {
    signImage.value = null;
  }
 
  if (!!stateDt.criteria?.value) {
    criteriaValue.value = stateDt.criteria?.value;
  }
}
async function search(params: any): Promise<ServerPaginationRes<any>> {
  const response = await bookingService.getBorrowDetailById(routeParam.value!.trans_uuid);
  returnValue.value = response.data.data;
  mainValue.value = JSON.parse(JSON.stringify(response.data.data));
  stateDt!.updateLastSearch(params, criteriaValue.value);
  // console.log(response.data.data[0].receive_signature, "receive_signature");
  if (response.data.data[0].receive_signature !== null && response.data.data[0].receive_signature !== "") {
    signImageReceive.value = response.data.data[0].receive_signature;
  } else {
    signImageReceive.value = null;
  }
  return (response.data as any);
}

function onShowReasonDetail(data: any) {
  remark_detail_visible.value = true;
  detail_remark.value = data.return_reason;
}
function onCancel() {
  void router.push({ name: "lessor-borrow-follow" });
}
</script>
