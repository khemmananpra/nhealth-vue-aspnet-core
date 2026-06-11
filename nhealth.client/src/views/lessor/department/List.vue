<template>
  <NHealthPage :title="$t('department.master')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
          <div class="col col-md-6">
            <FormField :label="$t('department.master.department_name')" path="department_name">
              <InputText v-model="criteriaValue.department_name" />
            </FormField>
          </div>
        </FormSearch>
      </div>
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
              <Column :header="$t('department.master.department_name')" field="department_name" sortable></Column>
              <Column :header="$t('general.master.updated_by')" field="updated_by"></Column>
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
import FormSearch from "@/components/content/FormSearch.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useDepartmentService } from "@/services/department.service";
import { Department, GetDepartmentListReq } from "@/services/model/department.model";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const toast = toastMsg();
const notification = useNotification();
const departmentService = useDepartmentService();

const criteriaValue = ref<GetDepartmentListReq>({});
const dataTableRef = ref<typeof MyDataTable | null>(null);
const stateDt = useStateDataTable("department-master");

async function onLoad() {
  if (stateDt.criteria?.value) {
    criteriaValue.value = stateDt.criteria.value;
  }
}

async function search(criteria: any) {
  const response = await departmentService.getList({ ...criteria, ...criteriaValue.value });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
  return response.data;
}

function clear() {
  criteriaValue.value.department_name = "";
  dataTableRef.value?.search({ page_index: 0 });
}

function onAdd() {
  void router.push({ name: "lessor-master-department-form", params: { mode: "create" } });
}

function onEdit(row: Department) {
  void router.push({ name: "lessor-master-department-form", params: { mode: "update", id: row.uuid } });
}
function onView(row: Department) {
  void router.push({ name: "lessor-master-department-form", params: { mode: "view", id: row.uuid } });
}
async function onDelete(row: Department) {
  try {
    const result = await notification.deleteConfirm();
    if (result.isConfirmed) {
      await departmentService.deleteById(row.uuid!);
      dataTableRef.value?.search();
      toast.success("Delete complete");
    }
  } catch (err) {
    notification.error({ error: err });
  }
}
</script>
