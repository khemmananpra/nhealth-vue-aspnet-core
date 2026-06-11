<template>
  <NHealthPage :title="`${capitalize(mode)} ${$t('internal.approval.role')}`" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <Card>
          <template #title>&nbsp;</template>
          <template #content>
            <div class="container-xl container-fluid">
              <div class="row">
                <div class="col-12">
                  <div class="col-12 col-lg-6">
                    <FormField :label="$t('user.table.field.role_name')" path="role_name" :vee-validate="v$">
                      <InputText
                        v-model="formValue.role_name"
                        :disabled="mode !== 'create'"
                        :placeholder="`${$t('general.input')} ${$t('user.table.field.role_name')}`"
                      />
                    </FormField>
                  </div>
                </div>
                <div :class="['col-12']">
                  <DataTable
                    :value="permissionsData"
                    dataKey="uuid"
                    tableStyle="min-width: 50rem"
                    scrollable
                    scrollHeight="400px"
                    :class="[{ 'border border-danger': summited && permissionValue?.length < 1 }]"
                    :disabled="true"
                  >
                    <!-- <Column selectionMode="multiple"  headerStyle="width: 5rem;" header-class="col-reverse">
                            <template #header="{column}">  
                                <span>All</span> 
                            </template>
                        </Column> -->
                    <Column headerStyle="width: 3rem">
                      <template #header>
                        <div class="d-flex gap-2">
                          <Checkbox v-model="permissionAll" binary @change="selectedAll" :disabled="mode === 'view'" />
                          <span>{{ $t("general.all") }}</span>
                        </div>
                      </template>
                      <template #body="{ data, index }">
                        <Checkbox
                          v-model="permissionValue"
                          :input-id="data.uuid"
                          :name="data.permission_code"
                          :value="data.uuid"
                          :disabled="mode === 'view'"
                          @change="
                            () => {
                              permissionAll = permissionValue.length === permissionsData.length;
                            }
                          "
                        />
                      </template>
                    </Column>
                    <Column field="permission_name" :header="$t('user.permission')"></Column>
                    <Column field="page" :header="$t('user.permission.page')"></Column>
                  </DataTable>
                </div>
                <span class="px-4 py-2">{{ permissionValue.length }} / {{ permissionsData.length }}</span>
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
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";

import { useRoleservice } from "@/services/roles.service";
import { Roles, Permissions } from "@/services/model/roles.model";

import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required, email } from "@vuelidate/validators";
import { capitalize, computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const roleService = useRoleservice();
const notification = useNotification();
const toast = toastMsg();

const mode = ref<string>(route.params.mode as string);
const formValue = ref<Roles>({});
const formRules = computed<ValidationArgs>(() => ({
  role_name: { required },
}));

const summited = ref<boolean>(false);
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

const permissionAll = ref<boolean>(false);
const permissionValue = ref<any[]>([]);

const permissionsData = ref<Permissions[]>([]);
async function onLoad() {
  try {
    const [permissionsDataRes] = await Promise.all([roleService.getPermisstions()]);
    permissionsData.value = permissionsDataRes.data.data;

    if (mode.value !== "create" && route.params.id) {
      const response = await roleService.getById(route.params.id as string);
      const { data } = response.data;
      formValue.value = data;
      permissionValue.value = data?.permission_uuid || [];
      permissionAll.value = permissionValue.value.length == permissionsData.value.length;
      summited.value = true;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onClickSave() {
  const valid = await v$.value.$validate();
  summited.value = true;

  if (valid && permissionValue.value.length > 0) {
    try {
      if (mode.value === "create") {
        await roleService.create({ ...formValue.value, permission_uuid: permissionValue.value });
      } else {
        await roleService.update({ ...formValue.value, permission_uuid: permissionValue.value });
      }

      toast.success("Save success");
      onClickBack();
    } catch (err) {
      notification.error({ error: err });
    }
  } else toast.warning("Please fill the data remaining");
}

function selectedAll() {
  if (permissionAll.value) permissionValue.value = permissionsData.value?.map((m) => m.uuid);
  else permissionValue.value = [];
}

function onClickBack() {
  void router.push({ name: "lessor-system-role-permission" });
}
</script>

<style lang="scss">
.col-reverse .p-column-header-content {
  flex-direction: row-reverse;
  gap: 0.5rem;
  justify-content: start;
}
</style>
