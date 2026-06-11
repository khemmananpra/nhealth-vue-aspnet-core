<template>
  <NHealthPage :title="$t('asset.status.internal.master')" :on-load="onLoad">
    <div class="row">
      <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
        <div class="row">
          <div class="col col-md-6">
            <FormField :label="$t('asset.status.internal.name')">
              <InputText v-model="criteriaValue.status_name" :placeholder="`${$t('general.input')} ${$t('asset.status.internal.name')}`" />
            </FormField>
          </div>
          <div class="col col-md-6">
            <FormField :label="$t('asset.status.internal')">
              <Dropdown
                v-model="criteriaValue.asset_status"
                :options="assetStatusOptions"
                option-label="name"
                option-value="code"
                :placeholder="`${$t('general.choose')} ${$t('asset.status.internal')}`"
                :filter="false"
                style="height: 40px"
                reset-filter-on-hide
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
              hidden-view-button
              hidden-delete-button
              hidden-edit-button
              @on:add="onAdd"
            >
              <Column :header="$t('general.action')" class="text-center align-top" style="width: 172px">
                <template #body="{ data }">
                  <div class="d-inline-flex gap-2 justify-content-start align-items-center" style="width: 156px">
                    <Button size="small" icon="pi pi-eye" outlined severity="secondary" @click="onView(data)" />
                    <Button size="small" icon="pi pi-pencil" outlined severity="success" @click="onEdit(data)" v-if="!!data?.hospital_name" />
                    <Button size="small" icon="pi pi-trash" outlined severity="danger" @click="onDelete(data)" v-if="!!data?.hospital_name" />
                  </div>
                </template>
              </Column>
              <Column :header="$t('asset.status.internal.name')" field="status_name" sortable></Column>
              <Column :header="$t('asset.status.internal')" field="asset_status"></Column>
              <Column :header="$t('general.master.created_date')" field="created_date" sortable>
                <template #body="{ data }">
                  <span v-format:datetime="data.created_date"></span>
                </template>
              </Column>
              <Column :header="$t('general.master.updated_date')" field="updated_date" sortable>
                <template #body="{ data }">
                  <span v-format:datetime="data.updated_date"></span>
                </template>
              </Column>
              <Column :header="$t('general.master.updated_by')" field="updated_by" style="width: 300px"></Column>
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
import { useAssetStatusInternalService } from "@/services/asset-status-internal.service";
import { useDataOptionService } from "@/services/data-options.service";
import { AssetStatusInternalReq, AssetStatusInternal } from "@/services/model/asset-status-internal.model";
import { ServerPaginationRes, Option } from "@/services/model/common.model";
import MyDataTable from "@/components/content/MyDataTable.vue";
import FormSearch from "@/components/content/FormSearch.vue";

const toast = toastMsg();
const notification = useNotification();
const assetStatusInternalService = useAssetStatusInternalService();
const dataOptionsService = useDataOptionService();

const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<AssetStatusInternalReq>({});
const assetStatusOptions = ref<Option[]>();
const stateDt = useStateDataTable("asset-status-internal-master");

async function onLoad() {
  if (stateDt.criteria?.value) {
    criteriaValue.value = stateDt.criteria.value;
  }
  const [assetStatusOptionRes] = await Promise.all([dataOptionsService.getAssetStatus()]);
  assetStatusOptions.value = assetStatusOptionRes.data.data;
}

async function search(params: any): Promise<ServerPaginationRes<AssetStatusInternal>> {
  const response = await assetStatusInternalService.getList({ ...params, ...criteriaValue.value });
  stateDt!.updateLastSearch(params, criteriaValue.value);
  return response.data;
}

async function clear() {
  criteriaValue.value.status_name = "";
  criteriaValue.value.asset_status = "";
  await dataTableRef.value?.search(stateDt.pagination?.value);
}

function onAdd() {
  void router.push({ name: "lessor-master-asset-status-internal-form", params: { mode: "create" } });
}

function onEdit(row: AssetStatusInternal) {
  void router.push({ name: "lessor-master-asset-status-internal-form", params: { mode: "update", id: row.uuid } });
}

function onView(row: AssetStatusInternal) {
  void router.push({ name: "lessor-master-asset-status-internal-form", params: { mode: "view", id: row.uuid } });
}

async function onDelete(row: AssetStatusInternal) {
  try {
    const result = await notification.deleteConfirm();
    if (result.isConfirmed) {
      await assetStatusInternalService.deleteById(row.uuid!);
      await dataTableRef.value?.search();
      toast.success("Delete complete");
    }
  } catch (err) {
    notification.error({ error: err });
  }
}
</script>
