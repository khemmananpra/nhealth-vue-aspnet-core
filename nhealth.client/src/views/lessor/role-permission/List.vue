<template>
  <NHealthPage :title="$t('internal.approval.role')" :on-load="onLoad">
    <div class="row">
      <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
        <div class="row">
          <div class="col col-md-6">
            <FormField :label="$t('user.table.field.role_name')">
              <InputText v-model="criteriaValue.role_name" :placeholder="`${$t('general.search')} ${$t('user.table.field.role_name')}`" />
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
              @on:add="onAdd()"
              hidden-edit-button
              hidden-view-button
              hidden-delete-button
            >
              <Column :header="$t('general.action')" class="text-center align-top" style="width: 172px">
                <template #body="{ data }">
                  <div class="d-inline-flex gap-2 justify-content-start align-items-center" style="width: 156px">
                    <Button size="small" icon="pi pi-eye" outlined severity="secondary" @click="onView(data)" />
                    <Button v-if="!!data?.hospital_id" size="small" icon="pi pi-pencil" outlined severity="success" @click="onEdit(data)" />
                    <Button v-if="!!data?.hospital_id" size="small" icon="pi pi-trash" outlined severity="danger" @click="onDelete(data)" />
                  </div>
                </template>
              </Column>
              <Column :header="$t('user.table.field.role_name')" field="role_name" sortable></Column>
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
import { useRoleservice } from "@/services/roles.service";
import { useDataOptionService } from "@/services/data-options.service";
import { GetRolesListReq, GetRolesListRes, Permissions } from "@/services/model/roles.model";
import { ServerPaginationRes, Option } from "@/services/model/common.model";
import MyDataTable from "@/components/content/MyDataTable.vue";
import FormSearch from "@/components/content/FormSearch.vue";

const toast = toastMsg();
const notification = useNotification();
const roleService = useRoleservice();
const dataOptionsService = useDataOptionService();

const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<GetRolesListReq>({});
const permissionsData = ref<Permissions[]>();
const stateDt = useStateDataTable("role-permission-master");

async function onLoad() {
  if (stateDt.criteria?.value) {
    criteriaValue.value = stateDt.criteria.value;
  }
  // const [ permissionsDataRes ] = await Promise.all([
  //     roleService.getPermisstions(),
  // ]);
  // permissionsData.value = permissionsDataRes.data.data;
}

async function search(params: any): Promise<ServerPaginationRes<GetRolesListRes[]>> {
  const response = await roleService.getList({ ...params, ...criteriaValue.value });
  stateDt!.updateLastSearch(params, criteriaValue.value);
  return response.data;
}

async function clear() {
  criteriaValue.value.role_name = "";
  await dataTableRef.value?.search(stateDt.pagination?.value);
}

function onAdd() {
  void router.push({ name: "lessor-system-role-permission-form", params: { mode: "create" } });
}

function onEdit(row: GetRolesListRes) {
  void router.push({ name: "lessor-system-role-permission-form", params: { mode: "update", id: row.uuid } });
}

function onView(row: GetRolesListRes) {
  void router.push({ name: "lessor-system-role-permission-form", params: { mode: "view", id: row.uuid } });
}

async function onDelete(row: GetRolesListRes) {
  try {
    const result = await notification.deleteConfirm();
    if (result.isConfirmed) {
      await roleService.deleteById(row.uuid!);
      await dataTableRef.value?.search();
      toast.success("Delete complete");
    }
  } catch (err) {
    notification.error({ error: err });
  }
}
</script>
