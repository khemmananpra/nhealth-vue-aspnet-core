<template>
  <NHealthPage :title="$t('approval.delivery.master')" :on-load="onLoad">
    <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="onClickClear" :default-collapse="!stateDt.criteria?.value">
      <div class="row">
        <div class="col">
          <div class="container-xl container-fluid">
            <div class="row">
              <div class="col-12 col-md-4">
                <FormField :label="$t('asset.status')">
                  <Dropdown
                    :filter="true"
                    :showClear="true"
                    reset-filter-on-hide
                    :options="approvalRenterDetailStatus"
                    optionLabel="label"
                    v-model="criteriaValue.status"
                    optionValue="key"
                    :placeholder="`${$t('general.choose')} ${$t('asset.status')}`"
                    @change="onStatusChange"
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-4">
                <FormField :label="$t('approval.delivery.order_code')">
                  <InputText v-model="criteriaValue.order_code" :placeholder="`${$t('general.input')} ${$t('approval.delivery.order_code')}`" />
                </FormField>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FormSearch>
    <div class="row">
      <MyDataTable
        ref="dataTableRef"
        :initial-pagination="stateDt.pagination?.value"
        :search-function="onSearch"
        hidden-view-button
        hidden-delete-button
        hidden-edit-button
        hidden-add-button
        :hiddenExportButton="true"
        @on:select="onRowSelect"
      >
        <Column :header="$t('general.action')" class="text-center" style="width: 172px">
          <template #body="{ data }">
            <div class="" @click.prevent="onEdit(data)">
              <span class="text-primary fw-bold"> {{ $t("general.detail") }}</span>
            </div>
          </template>
        </Column>
        <Column :header="$t('approval.delivery.order_code')" field="order_code"></Column>
        <Column :header="$t('approval.delivery.status')" field="status">
          <template #body="{ data }">
            <span class="text-capitalize">{{ data.status }}</span>
          </template>
        </Column>
        <Column :header="$t('approval.delivery.department')" field="department_name"></Column>
        <Column :header="$t('approval.delivery.approve_by')" field="approved_by"></Column>
        <Column :header="$t('approval.delivery.approve_date')" field="approved_date">
          <template #body="{ data }"> <span v-format:datetime="data.approved_date"></span></template>
        </Column>
      </MyDataTable>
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
import { useRouter } from "vue-router";
import { RentApprovalSearchReq, RentApprovalRes } from "@/services/model/internal-approval.model";
import { useIntalnalApprovalService } from "@/services/internal-approval.service";

const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<RentApprovalSearchReq>({});
const internalApproveService = useIntalnalApprovalService();
const notification = useNotification();
const router = useRouter();
const toast = toastMsg();
const stateDt = useStateDataTable("approval-list");

const approvalRenterDetailStatus = ref([
  { key: "waiting_approve", label: "Waiting Approve" },
  { key: "approved", label: "Approved" },
  { key: "reject", label: "Reject" },
  { key: "order_canceled", label: "Order canceled" },
]);

async function onLoad() {
  try {
    // const filters: any = [];
    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria.value;
    } else {
      const defaultStatus = approvalRenterDetailStatus.value.find((option) => option.key === "waiting_approve");
      criteriaValue.value.status = defaultStatus?.key;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}
async function onSearch(criteria: any) {
  // const filters: any = [];

  // localStorage.setItem("status_approval_local", criteriaValue.value.status ?? "");
  // localStorage.setItem("order_code_approval_local", criteriaValue.value.order_code ?? "");

  const response = await internalApproveService.getRenterApprovalList({ ...criteria, ...criteriaValue.value });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
  return response.data;
}
function onRowSelect(e) {
  void router.push({ name: "lessor-approval-delivery-form", params: { mode: "update", id: e.data.approve_rent_tran_detail_uuid } });
}

function onEdit(row) {
  void router.push({
    name: "lessor-approval-delivery-form",
    params: {
      mode: "detail",
      id: row.approve_rent_tran_detail_uuid,
    },
  });
}

async function onClickClear() {
  // criteriaValue.value.status = undefined;
  // criteriaValue.value.order_code = undefined;
  // localStorage.setItem("status_approval_local", "");
  // localStorage.setItem("order_code_approval_local", "");
  criteriaValue.value = {};
  await dataTableRef.value?.search();
}
function onStatusChange(event) {
  // localStorage.setItem("status_approval_local", event.value);
}
</script>
