<template>
  <NHealthPage :title="$t('internal.approval.master')" :on-load="onLoad" class="nhealth-internal-approval">
    <div class="row">
      <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
        <div class="row">
          <div class="col-12 col-md-6">
            <FormField :label="$t('internal.approval.type')">
              <Dropdown
                v-model="criteriaValue.approval_type"
                :options="ApprovalTypeOption"
                optionValue="code"
                optionLabel="name"
                :placeholder="`${$t('general.choose')} ${$t('internal.approval.type')}`"
              />
            </FormField>
          </div>
          <div class="col-12 col-md-6">
            <FormField :label="$t('internal.approval.role')">
              <Dropdown
                v-model="criteriaValue.role_id"
                :options="rolesOption"
                optionValue="code"
                optionLabel="name"
                :placeholder="`${$t('general.choose')} ${$t('internal.approval.role')}`"
              />
            </FormField>
          </div>
        </div>
      </FormSearch>
    </div>

    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <MyDataTable
              ref="dataTableRef"
              :search-function="search"
              :initial-pagination="stateDt.pagination?.value"
              hidden-add-button
              hidden-edit-button
              @on:edit="onEdit"
              @on:view="onView"
              @on:delete="onDelete"
            >
              <Column :header="$t('internal.approval.type')" field="approval_type">
                <template #body="{ data }">
                  <span>{{ snakeCaseToCapitalCase(data.approval_type) }}</span>
                </template>
              </Column>
              <Column :header="$t('internal.approval.total.sequence')" field="total_sequence"></Column>
              <Column :header="$t('general.master.created_date')" field="created_date">
                <template #body="{ data }">
                  <span v-format:datetime="data.created_date"></span>
                </template>
              </Column>
              <Column :header="$t('general.master.updated_date')" field="updated_date">
                <template #body="{ data }">
                  <span v-format:datetime="data.updated_date"></span>
                </template>
              </Column>
              <Column :header="$t('general.master.updated_by')" field="updated_by" style="width: 300px"></Column>

              <template #header-right>
                <div
                  v-tooltip="{
                    value: 'Approved Type have been added.',
                    showDelay: 100,
                    hideDelay: 1000,
                    disabled: approvalTypeAdded.length < ApprovalTypeOption.length,
                  }"
                >
                  <Button
                    icon="pi pi-plus"
                    size="small"
                    :label="$t('general.add')"
                    @click.prevent="onAdd"
                    :disabled="!(approvalTypeAdded.length < ApprovalTypeOption.length)"
                  />
                </div>
              </template>
            </MyDataTable>
          </template>
        </Card>
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import router from "@/router";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { ref } from "vue";
import { useIntalnalApprovalService } from "@/services/internal-approval.service";
import { useRoleservice } from "@/services/roles.service";
import { useDataOptionService } from "@/services/data-options.service";
import { InternalApprovalSearchRes, InternalApprovalSearchReq } from "@/services/model/internal-approval.model";
import { ServerPaginationRes, Option } from "@/services/model/common.model";
import { snakeCaseToCapitalCase } from "@/utils";
import MyDataTable from "@/components/content/MyDataTable.vue";
import FormSearch from "@/components/content/FormSearch.vue";

const toast = toastMsg();
const notification = useNotification();
const internalApproveService = useIntalnalApprovalService();
const dataOptionsService = useDataOptionService();
const roleService = useRoleservice();

const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<InternalApprovalSearchReq>({});
const stateDt = useStateDataTable("internal-approval-master");
const ApprovalTypeOption = ref<Option[]>([]);
const rolesOption = ref<Option[]>([]);

const approvalTypeAdded = ref<string[]>([]);
async function onLoad() {
  if (stateDt.criteria?.value) {
    criteriaValue.value = stateDt.criteria.value;
  }
  const [rolesOptionReq, ApprovalTypeOptionReq, approvalTypeAddedReq] = await Promise.all([
    dataOptionsService.getApprovalRent(),
    dataOptionsService.getApproveType(),
    internalApproveService.approvalAdded(),
  ]);
  rolesOption.value = rolesOptionReq.data.data;
  ApprovalTypeOption.value = ApprovalTypeOptionReq.data.data;
  approvalTypeAdded.value = approvalTypeAddedReq.data.data;
}

async function search(params: any): Promise<ServerPaginationRes<InternalApprovalSearchRes[]>> {
  const response = await internalApproveService.getList({ ...params, ...criteriaValue.value });
  stateDt!.updateLastSearch(params, criteriaValue.value);
  return response.data;
}

async function clear() {
  criteriaValue.value = {};
  await dataTableRef.value?.search(stateDt.pagination?.value);
}

function onAdd() {
  void router.push({ name: "lessor-master-internal-approval-form", params: { mode: "create" } });
}

function onEdit(row: InternalApprovalSearchRes) {
  void router.push({ name: "lessor-master-internal-approval-form", params: { mode: "update", id: row.approval_type } });
}

function onView(row: InternalApprovalSearchRes) {
  void router.push({ name: "lessor-master-internal-approval-form", params: { mode: "view", id: row.approval_type } });
}

async function onDelete(row: InternalApprovalSearchRes) {
  try {
    const result = await notification.deleteConfirm();
    if (result.isConfirmed) {
      await internalApproveService.deleteWithApprovalType(row.approval_type!);
      await dataTableRef.value?.search();

      let res = await internalApproveService.approvalAdded();
      approvalTypeAdded.value = res.data.data;

      toast.success("Delete complete");
    }
  } catch (err) {
    notification.error({ error: err });
  }
}
</script>
