<template>
  <NHealthPage :title="`${capitalize(mode)} ${$t('department.field.department_name')}`" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <Card>
          <template #title>&nbsp;</template>
          <template #content>
            <div class="container-xl container-fluid">
              <div class="row">
                <div class="col col-md-6">
                  <FormField :label="$t('department.master.department_name')" path="department_name" :vee-validate="v$">
                    <InputText v-model="formValue.department_name" :disabled="mode === 'view'" />
                  </FormField>
                </div>
              </div>
              <div class="row pt-4">
                <div class="col d-flex justify-content-end gap-3">
                  <Button :label="$t('general.save')" @click.prevent="onClickSave" v-if="mode !== 'view'" />
                  <Button severity="secondary" outlined :label="$t('general.cancel')" @click="onClickBack" />
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
    <div class="row" v-if="mode !== 'create'">
      <div class="col">
        <Card>
          <template #content>
            <MyDataTable
              ref="dataTableRef"
              :search-function="search"
              :initial-pagination="stateDt.pagination?.value"
              :hiddenAddButton="mode !== 'update'"
              @on:add="onAdd"
              @on:edit="onEdit"
              @on:view="onView"
              @on:delete="onDelete"
            >
              <Column :header="$t('sub.department')" field="sub_department_name"></Column>
              <Column :header="$t('general.master.updated_by')" field="updated_by"></Column>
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
import { useDepartmentService } from "@/services/department.service";
import { useSubDepartmentService } from "@/services/sub-department.service";
import { Department } from "@/services/model/department.model";
import { SubDepartments, GetSubDepartmentListReq } from "@/services/model/sub-department.model";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { capitalize, computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

import MyDataTable from "@/components/content/MyDataTable.vue";
import { useStateDataTable } from "@/stores/datatable.store";

const route = useRoute();
const router = useRouter();
const departmentService = useDepartmentService();
const subDepartmentService = useSubDepartmentService();
const notification = useNotification();
const toast = toastMsg();

const mode = ref<string>(route.params.mode as string);
const formValue = ref<Department>({});
const formRules = computed<ValidationArgs>(() => ({
  department_name: { required },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

const subDeptValue = ref<GetSubDepartmentListReq>({});
const dataTableRef = ref<MyDataTable>(null);
const stateDt = useStateDataTable("sub-department-master");

async function onLoad() {
  try {
    if (mode.value !== "create" && route.params.id) {
      const response = await departmentService.getById(route.params.id as string);
      formValue.value = response.data.data;
      subDeptValue.value.department_uuid = route.params.id as string;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onClickSave() {
  const valid = await v$.value.$validate();
  if (valid) {
    try {
      if (mode.value === "create") {
        await departmentService.create(formValue.value);
      } else {
        await departmentService.update(formValue.value);
      }

      toast.success("Save success");
      onClickBack();
    } catch (err) {
      notification.error({ error: err });
    }
  }
}

function onClickBack() {
  void router.push({ name: "lessor-master-department" });
}

async function search(criteria: any) {
  //debugger;
  const response = await subDepartmentService.getList({ ...criteria, ...subDeptValue.value });

  return response.data;
}
function onAdd() {
  void router.push({ name: "lessor-master-sub-department-form", params: { mode: "create", dept: subDeptValue.value.department_uuid } });
}
function onEdit(row: SubDepartments) {
  void router.push({ name: "lessor-master-sub-department-form", params: { mode: "update", dept: subDeptValue.value.department_uuid, id: row.uuid } });
}
function onView(row: SubDepartments) {
  void router.push({ name: "lessor-master-sub-department-form", params: { mode: "view", dept: subDeptValue.value.department_uuid, id: row.uuid } });
}
async function onDelete(row: SubDepartments) {
  try {
    const result = await notification.deleteConfirm();
    if (result.isConfirmed) {
      await subDepartmentService.deleteById(row.uuid!);
      dataTableRef.value.search();
      toast.success("Delete complete");
    }
  } catch (err) {
    notification.error({ error: err });
  }
}
</script>
