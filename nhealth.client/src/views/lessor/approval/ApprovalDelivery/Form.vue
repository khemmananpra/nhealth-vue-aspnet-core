<template>
  <NHealthPage :title="$t('approval.delivery.master')" :on-load="onLoad">
    <div class="row">
      <div class="col-sm-12">
        <span class="fw-bold">{{ $t("approval.delivery.order_code") }}: {{ assetSelected?.order_code }} </span>
      </div>
      <Card class="mt-2">
        <template #content>
          <span class="fw-bold"> {{ $t("approval.delivery.list_product") }}</span>

          <DataTable :value="assetSelected?.assets" editMode="cell" tableStyle="min-width: 50rem">
            <Column :header="$t('general.no')">
              <template #body="{ index }">
                {{ index + 1 }}
              </template>
            </Column>
            <Column field="brand_name_en" :header="$t('general.brand')"></Column>
            <Column field="model_name" :header="$t('general.model')"></Column>
            <Column field="serial_no" :header="$t('general.serial')"></Column>
            <Column field="department_name" :header="$t('general.department')"></Column>
            <Column :header="$t('approval.delivery.rental_plan')">
              <template #body="{ data }">
                <span v-format:datetime="data.start_date"></span> - <span v-format:datetime="data.end_date"></span>
              </template>
            </Column>
            <Column field="qty" :header="$t('general.qty')"></Column>
            <Column field="unit_price" :header="$t('general.price')">
              <template #body="{ data }"> <span v-format:currency="data.unit_price"></span>/ {{ data.rental_option }} </template>
            </Column>
            <Column field="total" :header="$t('general.total_amount')">
              <template #body="{ data }">
                <span v-format:currency="data.total_price">{{ data.total_price }} </span>
              </template>
            </Column>
            <Column :header="$t('general.remark')" field="remark">
              <template #body="{ data, index }">
                <InputText
                  v-model.trim="data.remark"
                  v-tooltip.left="data.remark"
                  :maxLength="400"
                  :readonly="isNotAllowAction || assetSelected?.role_name == 'Director Approve'"
                  size="small"
                  @update:model-value="(v) => onChangeRemark(data, v, index)"
                />
              </template>
            </Column>
          </DataTable>
        </template>
      </Card>
      <div class="text-end mt-1">{{ $t("general.total") }} {{ assetSelected ? assetSelected?.assets?.length : 0 }} {{ $t("general.item") }}.</div>
    </div>
    <div class="row">
      <div class="col-sm-12">
        <span class="fw-bold fs-5 mt-2">{{ $t("approval.delivery.cus_info") }}</span>
        <div class="col-6">
          <span class="fw-bold">{{ $t("general.name") }} : </span> {{ assetSelected?.customer_info?.hospital_name }}
        </div>
        <span class="fw-bold">{{ $t("general.address") }} : </span> {{ assetSelected?.customer_info?.street_address }}
        {{ assetSelected?.customer_info?.sub_district }}
        {{ assetSelected?.customer_info?.city }}
        {{ assetSelected?.customer_info?.state }}
        {{ assetSelected?.customer_info?.zip_code }}
        <span class="fw-bold"
          ><br />
          {{ $t("general.contact") }} :
        </span>
        {{ assetSelected?.customer_info?.contract_name }} <span class="fw-bold">{{ $t("general.tel") }} : </span>
        {{ assetSelected?.customer_info?.tel_no }}
      </div>
    </div>
    <FormField :label="$t('general.reason')" class="mt-2 fw-bold">
      <textarea cols="1000" class="col-12 col-md-12" :disabled="isNotAllowAction" v-model="formValue.reason" rows="4" maxlength="1000" />
    </FormField>
    <span>
      <!-- <div style="text-align: right" v-text="formValue?.reason == undefined || null ? 0 + '/ 1000' : formValue?.reason.length + '/ 1000'"></div> -->
    </span>
    <div class="row">
      <div class="col-6">
        <div class="row col-sm-12">
          <div class="col-sm-4">
            <span class="fw-bold">{{ $t("general.role") }} : </span> <br />
            <!-- {{ assetSelected?.role_type }} -->
            {{ assetSelected?.role_name }}
          </div>
          <div class="col-sm-4">
            <span class="fw-bold">{{ $t("general.status") }} : </span><br />
            <span class="text-capitalize">{{ assetSelected?.status }}</span>
          </div>
          <div class="col-sm-4">
            <span class="fw-bold">{{ $t("general.approve_date") }} : </span>
            <p class="col-12" v-dateFormat="assetSelected?.approved_date" />
          </div>
        </div>
      </div>
      <div class="col-6">
        <!-- v-if="assetSelected?.status !== 'approved' && assetSelected?.status !== 'reject'" -->
        <div class="mt-4 col d-flex justify-content-end gap-3">
          <Button severity="secondary" outlined :label="$t('general.back')" @click.prevent="onClickBack" />
          <Button severity="danger" :label="$t('general.reject')" @click.prevent="onRejectRenter" :disabled="isNotAllowAction" />
          <Button severity="success" :label="$t('general.approve')" @click.prevent="onApproveRenter" :disabled="isNotAllowAction" />
        </div>
      </div>
    </div>
  </NHealthPage>
</template>
<script setup lang="ts">
import { maxLength } from "@vuelidate/validators";
import { max } from "moment";
import FormField from "@/components/content/FormField.vue";
import FormSearch from "@/components/content/FormSearch.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { ref, computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import { decode, encode } from "js-base64";
import {
  RentApprovalRes,
  RentApproveReq,
  RentRejectReq,
  ApproveRentRes,
  ApprovalRentRejectReq,
  ApprovalRentApproveReq,
} from "@/services/model/internal-approval.model";
import { useIntalnalApprovalService } from "@/services/internal-approval.service";

const internalApproveService = useIntalnalApprovalService();
const notification = useNotification();
const router = useRouter();
const toast = toastMsg();
const stateDt = useStateDataTable("approval-delivery-detail-list");
const routeParam = ref<(RentApprovalRes & { id?: string }) | null>(null);
const route = useRoute();
const assetSelected = ref<ApproveRentRes>();
const formValue = ref<RentApproveReq>({});
const renterApprove = ref<RentApproveReq>();
const renterReject = ref<RentRejectReq>();
const totalAsset = ref<Number>(0);
const totalApprove = ref<Number>(0);
const statusDetail = ref();
const isNotAllowAction = ref<boolean>(true);
const roleType = ref();
async function onLoad() {
  try {
    if (route.params.id) {
      const response = await internalApproveService.getRenterAssetById(route.params.id as string);
      assetSelected.value = response.data.data;
      formValue.value.reason = assetSelected?.value?.reason ?? "";
      statusDetail.value = assetSelected.value.status;
      isNotAllowAction.value = statusDetail.value != "waiting_approve";
    }
  } catch (err) {
    notification.error({ error: err });
  }
}
function onChangeRemark(data: any, value: string, index: number) {
  assetSelected[index] = value;
}
async function onRejectRenter() {
  try {
    if (formValue.value?.reason === undefined || formValue.value?.reason === "" || formValue.value?.reason === null) {
      toast.warning("Please input Reason");
    } else {
      let rejectModel: ApprovalRentRejectReq = {
        approve_rent_detail_uuid: route?.params?.id as string,
        reason: formValue.value?.reason,
        assets: assetSelected.value?.assets,
      };
      await internalApproveService.updateRejectStatus(rejectModel);
      toast.success("Save complete");
      onClickBack();
    }
  } catch (err) {
    notification.error({ error: err });
  }
}
async function onApproveRenter() {
  try {
    let approveModel: ApprovalRentApproveReq = {
      approve_rent_detail_uuid: route?.params?.id as string,
      reason: formValue.value?.reason,
      assets: assetSelected.value?.assets,
    };
    await internalApproveService.updateApproveStatus(approveModel);
    toast.success("Save complete");
    onClickBack();
  } catch (err) {
    notification.error({ error: err });
  }
}
function onClickBack() {
  void router.push({
    name: "lessor-approval-delivery",
  });
}
</script>
