<template>
  <NHealthPage :title="$t('master.tooling')" :on-load="onLoad">
    <div class="row">
      <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
        <div class="row">
          <div class="col col-md-6">
            <FormField :label="$t('master.id_code')">
              <InputText v-model="criteriaValue.id_code" :placeholder="$t('master.id_code', { pre: $t('cm.enter') })" />
            </FormField>
          </div>
          <div class="col col-md-6">
            <FormField :label="$t('master.serial')">
              <InputText v-model="criteriaValue.serial_no" :placeholder="$t('master.serial', { pre: $t('cm.enter') })" />
            </FormField>
          </div>
          <div class="col col-md-6">
            <FormField :label="$t('master.type')">
              <Dropdown
                v-model="criteriaValue.asset_type_id"
                :options="assetTypeOption"
                option-label="name"
                option-value="code"
                :placeholder="$t('master.type', { pre: $t('cm.select') })"
                filter
                style="height: 40px"
                reset-filter-on-hide
              />
            </FormField>
          </div>
          <div class="col col-md-6">
            <FormField :label="$t('master.category')">
              <Dropdown
                v-model="criteriaValue.category_id"
                :options="categoryOptionWrap"
                option-label="name"
                option-value="code"
                :placeholder="$t('master.category', { pre: $t('cm.select') })"
                filter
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
              <Column :header="$t('general.action')" class="text-center align-top" style="width: 100px">
                <template #body="{ data }">
                  <div class="d-inline-flex gap-2 justify-content-start align-items-center w-100">
                    <Button size="small" icon="pi pi-eye" outlined severity="secondary" @click="onView(data)" />
                    <Button size="small" icon="pi pi-pencil" outlined severity="success" @click="onEdit(data)" />
                    <!-- <Button size="small" icon="pi pi-trash" outlined severity="danger" @click="onDelete(data)" v-if="!!data?.hospital_name" /> -->
                  </div>
                </template>
              </Column>
              <Column :header="$t('master.tb.id_code')" field="id_code" style="width: 120px"></Column>
              <Column :header="$t('master.tb.category')" field="category_name"></Column>
              <Column :header="$t('master.tb.brand')" field="brand_name_en"></Column>
              <Column :header="$t('master.tb.model')" field="model_name"></Column>
              <Column :header="$t('master.tb.serial')" field="serial_no" style="width: 120px"></Column>
              <Column :header="$t('master.tb.cal_date')" field="cal_date" style="width: 15%">
                <template #body="{ data }">
                  <span v-format:date="data.cal_date"></span>
                </template>
              </Column>
              <Column :header="$t('master.tb.next_cal_date')" field="next_cal_date" style="width: 15%">
                <template #body="{ data }">
                  <span v-format:date="data.next_cal_date"></span>
                </template>
              </Column>
              <Column :header="$t('master.tb.certificate_no')" field="certificate_no" style="width: 15%"></Column>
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
import { ref, computed } from "vue";
import { useToolingService } from "@/services/tooling.service";
import { useAssetService } from "@/services/asset.service";
import { ToolingCriterial, ToolingListResponse } from "@/services/model/tooling.model";
import { ServerPaginationRes, Option } from "@/services/model/common.model";
import MyDataTable from "@/components/content/MyDataTable.vue";
import FormSearch from "@/components/content/FormSearch.vue";

const toast = toastMsg();
const notification = useNotification();
const assetService = useAssetService();
const toolingService = useToolingService();

const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<ToolingCriterial>({});
const assetTypeOption = ref<Option[]>([]);
const categoryOption = ref<Option[]>([]);
const stateDt = useStateDataTable("asset-status-internal-master");

const categoryOptionWrap = computed(() => {
  const filters = categoryOption.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
  if (filters.length === 1) {
    const [first] = filters;
    criteriaValue.value.category_id = parseInt(String(first?.code));
  }
  return filters.length < 1 ? categoryOption.value : filters;
});

async function onLoad() {
  if (stateDt.criteria?.value) {
    criteriaValue.value = stateDt.criteria.value;
  }
  const [assetTypeOptionRes, categoryOptionRes] = await Promise.all([assetService.getAssetTypeOption(), assetService.getAssetCategoryOption()]);
  assetTypeOption.value = assetTypeOptionRes.data.data;
  categoryOption.value = categoryOptionRes.data.data;
}

async function search(params: any): Promise<ServerPaginationRes<ToolingListResponse>> {
  const response = await toolingService.getList({ ...params, ...criteriaValue.value });
  stateDt!.updateLastSearch(params, criteriaValue.value);
  return response.data as any;
}

async function clear() {
  criteriaValue.value = {};
  await dataTableRef.value?.search(stateDt.pagination?.value);
}

function onAdd() {
  void router.push({ name: "lessor-master-tooling-form", params: { mode: "create" } });
}

function onEdit(row: ToolingListResponse) {
  // console.log( row );
  void router.push({ name: "lessor-master-tooling-form", params: { mode: "update", id: row.uuid } });
}

function onView(row: ToolingListResponse) {
  void router.push({ name: "lessor-master-tooling-form", params: { mode: "view", id: row.uuid } });
}

// async function onDelete(row: ToolingListResponse) {
//   try {
//     const result = await notification.deleteConfirm();
//     if (result.isConfirmed) {
//       await toolingService.deleteById(row.uuid!);
//       await dataTableRef.value?.search();
//       toast.success("Delete complete");
//     }
//   } catch (err) {
//     notification.error({ error: err });
//   }
// }
</script>
