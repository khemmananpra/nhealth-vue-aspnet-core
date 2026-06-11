<template>
  <NHealthPage :title="$t('building.master')" :on-load="onLoad">
    <div class="row">
      <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
        <div class="row">
          <div class="col col-md-6">
            <FormField :label="$t('building.master.building_name')">
              <InputText v-model="criteriaValue.building_name" />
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
              @on:add="onAdd"
              @on:edit="onEdit"
              @on:view="onView"
              @on:delete="onDelete"
            >
              <Column :header="$t('building.master.building_name')" field="building_name" sortable></Column>
              <Column :header="$t('general.master.updated_by')" field="updated_by" style="width: 300px"></Column>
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
import { useBuildingService } from "@/services/building.service";
import { GetBuildingListReq, Building } from "@/services/model/building.model";
import { ServerPaginationRes } from "@/services/model/common.model";
import MyDataTable from "@/components/content/MyDataTable.vue";
import FormSearch from "@/components/content/FormSearch.vue";

const toast = toastMsg();
const notification = useNotification();
const buildingService = useBuildingService();

const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<GetBuildingListReq>({});
const stateDt = useStateDataTable("building-master");

async function onLoad() {
  if (stateDt.criteria?.value) {
    criteriaValue.value = stateDt.criteria.value;
  }
}

async function search(params: any): Promise<ServerPaginationRes<Building>> {
  const response = await buildingService.getList({ ...params, ...criteriaValue.value });
  stateDt!.updateLastSearch(params, criteriaValue.value);
  return response.data;
}

async function clear() {
  criteriaValue.value.building_name = "";
  await dataTableRef.value?.search({ page_index: 0 });
}

function onAdd() {
  void router.push({ name: "lessor-master-building-form", params: { mode: "create" } });
}

function onEdit(row: Building) {
  void router.push({ name: "lessor-master-building-form", params: { mode: "update", id: row.uuid } });
}

function onView(row: Building) {
  void router.push({ name: "lessor-master-building-form", params: { mode: "view", id: row.uuid } });
}

async function onDelete(row: Building) {
  try {
    const result = await notification.deleteConfirm();
    if (result.isConfirmed) {
      await buildingService.deleteById(row.uuid!);
      await dataTableRef.value?.search();
      toast.success("Delete complete");
    }
  } catch (err) {
    notification.error({ error: err });
  }
}
</script>
