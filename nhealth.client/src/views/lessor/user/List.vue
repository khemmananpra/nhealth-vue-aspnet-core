<template>
  <NHealthPage :title="$t('user.profile')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
          <div class="container-xl container-fluid">
            <div class="row">
              <div class="col-12 col-md-6">
                <FormField :label="$t('user.user_name')" path="department_name">
                  <InputText v-model="criteriaValue.username" :placeholder="`${$t('general.search')} ${$t('user.user_name')}`" />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('user.role_name')" path="department_name">
                  <Dropdown
                    v-model="criteriaValue.role_id"
                    :options="userRoleOptions"
                    option-label="name"
                    option-value="code"
                    :placeholder="`${$t('general.choose')} ${$t('user.role_name')}`"
                    :filter="true"
                    style="height: 40px"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('user.status')" path="department_name">
                  <Dropdown
                    v-model="criteriaValue.status"
                    :options="userStatusOptions"
                    option-label="name"
                    option-value="code"
                    :placeholder="`${$t('general.choose')} ${$t('user.status')}`"
                    :filter="true"
                    style="height: 40px"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
            </div>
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
              <!-- -->
              <Column :header="$t('user.user_name')" field="username" body-class="align-top" style="padding-top: 0.68rem !important"></Column>
              <Column
                :header="$t('user.role_name')"
                field="role_name"
                body-class="align-top"
                style="min-width: 190px; padding-top: 0.68rem !important"
              >
                <template #body="{ data }">
                  <div class="d-flex align-items-center gap-1 flex-wrap" style="line-height: 1rem">
                    <Tag :style="{ background: 'var(--secondary-color)' }" v-for="(item, index) in data.roles?.split(',')">
                      <span class="text-base">{{ roleGetName(item) }}</span>
                    </Tag>
                  </div>
                </template>
              </Column>
              <Column
                :header="$t('asset.department')"
                field="department_name"
                body-class="align-top"
                style="padding-top: 0.68rem !important; width: 120px"
              ></Column>
              <Column :header="$t('general.status')" field="status" body-class="align-top" style="padding-top: 0.68rem !important"></Column>
              <Column
                :header="$t('general.master.updated_by')"
                field="updated_by"
                body-class="align-top"
                style="padding-top: 0.68rem !important"
              ></Column>
              <Column :header="$t('general.master.updated_date')" field="updated_date" body-class="align-top" style="padding-top: 0.68rem !important">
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

import { useUserService } from "@/services/user.service";
import { GetUserListReq, Users } from "@/services/model/user.model";
import { Option } from "@/services/model/common.model";

import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const toast = toastMsg();
const notification = useNotification();
const userService = useUserService();

const criteriaValue = ref<GetUserListReq>({});
const dataTableRef = ref<typeof MyDataTable | null>(null);
const stateDt = useStateDataTable("user-master");

const userRoleOptions = ref<Option[]>([]);
const userStatusOptions = ref<Option[]>([
  { code: "active", name: "Active" },
  { code: "inactive", name: "Inactive" },
]);

const roleGetName = (id: any) => userRoleOptions.value.find((f) => f.code == id)?.name;

async function onLoad() {
  try {
    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria.value;
    }
    const [userRoleRes] = await Promise.all([userService.getRoleOption()]);
    userRoleOptions.value = userRoleRes.data.data;
  } catch (err) {
    notification.error({ error: err });
  }
}

async function search(criteria: any) {
  const response = await userService.getList({ ...criteria, ...criteriaValue.value });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
  return response.data;
}

function clear() {
  criteriaValue.value = {
    role_id: undefined,
    status: undefined,
    username: "",
  };
  dataTableRef.value?.search({ page_index: 0 });
}

function onAdd() {
  void router.push({ name: "lessor-system-user-form", params: { mode: "create" } });
}

function onEdit(row: Users) {
  void router.push({ name: "lessor-system-user-form", params: { mode: "update", id: row.uuid } });
}
function onView(row: Users) {
  void router.push({ name: "lessor-system-user-form", params: { mode: "view", id: row.uuid } });
}
async function onDelete(row: Users) {
  try {
    const result = await notification.deleteConfirm();
    if (result.isConfirmed) {
      await userService.deleteById(row.uuid!);
      dataTableRef.value?.search();
      toast.success("Delete complete");
    }
  } catch (err) {
    notification.error({ error: err });
  }
}
</script>
