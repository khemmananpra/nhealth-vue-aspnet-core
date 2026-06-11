<template>
  <NHealthPage :title="`${capitalize(mode)} ${$t('user.master')}`" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <Card>
          <template #title>&nbsp;</template>
          <template #content>
            <div class="container-xl container-fluid">
              <div class="row">
                <div class="col-12 col-lg-8 col-xl-9 d-flex flex-wrap align-content-start">
                  <div class="col-12">
                    <FormField :label="$t('user.user_name')" path="username" :vee-validate="v$" >
                      <!-- <InputText  
                        :model-value="formValue.username"
                        :disabled="mode === 'view'" placeholder="Input Username" 
                        @update:model-value="(e) => updateValue('username', e)"
                      />  -->
                      <InputText  
                        v-model.lazy="formValue.username"
                        :disabled="mode === 'view'" placeholder="Input Username" 
                      /> 
                    </FormField>
                  </div>
                  <!-- <InputText v-model="formValue.username" :disabled="mode === 'view'" placeholder="Input Username" /> -->
                  <div class="col-12 col-sm-12 col-lg-12 col-xl-6">
                    <FormField :label="$t('user.first_name')" path="first_name" :vee-validate="v$">
                      <InputText v-model="formValue.first_name" :disabled="mode === 'view'" placeholder="Input First Name (EN)" />
                    </FormField>
                  </div>
                  <div class="col-12 col-sm-12 col-md-12 col-xl-6 ps-0 ps-xl-1">
                    <FormField :label="$t('user.last_name')" path="last_name" :vee-validate="v$">
                      <InputText v-model="formValue.last_name" :disabled="mode === 'view'" placeholder="Input Last Name (EN)" />
                    </FormField>
                  </div>
                  <div class="col-12 col-sm-12 col-lg-12 col-xl-6">
                    <FormField :label="$t('user.first_name_th')" path="first_name_th" :vee-validate="v$">
                      <InputText v-model="formValue.first_name_th" :disabled="mode === 'view'" placeholder="Input First Name (TH)" />
                    </FormField>
                  </div>
                  <div class="col-12 col-sm-12 col-md-12 col-xl-6 ps-0 ps-xl-1">
                    <FormField :label="$t('user.last_name_th')" path="last_name_th" :vee-validate="v$">
                      <InputText v-model="formValue.last_name_th" :disabled="mode === 'view'" placeholder="Input Last Name (TH)" />
                    </FormField>
                  </div>
                  <div class="col-12">
                    <FormField :label="$t('user.user_position')" path="user_position" :vee-validate="v$">
                      <InputText v-model="formValue.user_position" :disabled="mode === 'view'" placeholder="Position" />
                    </FormField>
                  </div>
                  <div class="col-12">
                    <FormField :label="$t('asset.department')" path="department_id" :vee-validate="v$">
                      <Dropdown
                        v-model="formValue.department_id"
                        class="w-100"
                        optionLabel="name"
                        optionValue="code"
                        :options="departmentOption"
                        :placeholder="`${$t('general.choose')} ${$t('asset.department')}`"
                        :disabled="mode === 'view'"
                        :show-clear="mode !== 'view'"
                      />
                    </FormField>
                  </div>
                  <div class="col-12">
                    <FormField :label="$t('asset.sub_department')" path="sub_department_id" :vee-validate="v$">
                      <Dropdown
                        v-model="formValue.sub_department_id"
                        class="w-100"
                        optionLabel="name"
                        optionValue="code"
                        :options="subDepartmentOptionWrap"
                        :placeholder="`${$t('general.choose')} ${$t('asset.sub_department')}`"
                        :disabled="mode === 'view'"
                        :show-clear="mode !== 'view'"
                      />
                    </FormField>
                  </div>
                  <div class="col-12">
                    <FormField :label="$t('user.tel_no')" path="tel_no" :vee-validate="v$">
                      <InputText
                        v-model="formValue.tel_no"
                        :disabled="mode === 'view'"
                        @keydown="allowOnlyNumbersAndSpecialChars($event)"
                        placeholder="02-9999999#1234"
                        maxlength="15"
                      />
                    </FormField>
                  </div>
                  <div class="col-12">
                    <FormField :label="$t('user.status')" path="status" :vee-validate="v$">
                      <Dropdown
                        v-model="formValue.status"
                        :options="userStatusOptions"
                        option-label="name"
                        option-value="code"
                        placeholder="Select a Status"
                        :filter="true"
                        :disabled="mode == 'create' || mode === 'view'"
                        style="height: 40px"
                      />
                    </FormField>
                  </div>
                </div>
                <div class="col-12 col-lg-4 col-xl-3 ">
                  <div class="col-12 pt-1 py-1 py-sm-3 d-flex flex-wrap align-content-start h-100">
                    <label :class="[{ required: mode !== 'view' }, 'p-0 ps-lg-0 d-flex']" >{{ $t("user.role_name") }}</label>
                    <Listbox
                      :options="userRoleOptions"
                      :multiple="true"
                      :metaKeySelection="true"
                      :autoOptionFocus="false"
                      optionValue="code"
                      dataKey="code"
                      optionLabel="name"
                      :disabled="mode === 'view'"
                      :class="[{ 'border-danger': summited && rolesValue?.length < 1 }, 'w-100 ls-boxx d-flex flex-grow-1']"
                      style="height: calc(100% - 8px - 1rem)"
                    >
                      <template #option="{ option, index }">
                        <dev class="d-flex align-items-center gap-3">
                          <Checkbox v-model="rolesValue" :inputId="`tag--${option.code}`" :name="`tag--${option.code}`" :value="option.code" />
                          <label :for="`tag--${option.code}`" class="flex-grow-1">{{ option.name }}</label>
                        </dev>
                        <!-- <span v-if="!!textListFilter">"{{ textListFilter }}"</span> -->
                      </template>
                    </Listbox>                    
                  </div> 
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
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";

import { useUserService } from "@/services/user.service";
import { GetUserListReq, Users } from "@/services/model/user.model";
import { Option } from "@/services/model/common.model";

import { useDepartmentService } from "@/services/department.service";
import { useSubDepartmentService } from "@/services/sub-department.service";

import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required, email, helpers } from "@vuelidate/validators";
import { capitalize, computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import InputText from "primevue/inputtext";

const route = useRoute();
const router = useRouter();
const userService = useUserService();
const notification = useNotification();
const toast = toastMsg();

const mode = ref<string>(route.params.mode as string);
const formValue = ref<Users>({});
const formRules = computed<ValidationArgs>(() => ({
  username: {
    required,
    valid: helpers.withMessage(
      "Value is not a valid email address.",
      function (value: any) {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const forbiddenChars = /[, '"\s]/;
        return emailRegex.test(value) && !forbiddenChars.test(value);
      }
  )},
  status: { required },
  first_name: { required },
  last_name: { required },
  first_name_th: { required },
  last_name_th: { required },
  department_id: { required },
  // tel_no: { required },
}));

const departmentService = useDepartmentService();
const subDepartmentService = useSubDepartmentService();

const departmentOption = ref<Option[]>([]);
const subDepartmentOption = ref<Option[]>([]);

const summited = ref<boolean>(false);
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

const userRoleOptions = ref<Option[]>([]);

const userStatusOptions = ref<Option[]>([
  { code: "active", name: "Active" },
  { code: "inactive", name: "Inactive" },
]);

const rolesValue = ref<number[]>([]);

const subDepartmentOptionWrap = computed(() => {
  const filters = subDepartmentOption.value.filter((option) => option.key === formValue.value.department_id) as any;
  if (filters.length === 1) {
    formValue.value.sub_department_id = parseInt(filters[0].code!);
  }
  return filters;
});

async function onLoad() {
  try {
    const [userRoleRes, departmentOptionRes, subDepartmentOptionRes] = await Promise.all([
      userService.getRoleOption(),
      departmentService.getOption(),
      subDepartmentService.getOption(),
    ]);

    userRoleOptions.value = userRoleRes.data.data;
    departmentOption.value = departmentOptionRes.data.data;
    subDepartmentOption.value = subDepartmentOptionRes.data.data;

    if (mode.value !== "create" && route.params.id) {
      const response = await userService.getById(route.params.id as string);
      const { data } = response.data;
      formValue.value = data;
      rolesValue.value = (data.roles as string)?.split(",").map((m) => Number(m)) || [];
      summited.value = true;
    } else {
      formValue.value.status = "inactive";
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onClickSave() {
  const valid = await v$.value.$validate();
  summited.value = true;
  if (valid && rolesValue.value.length > 0) {
    try {
      if (mode.value === "create") {
        await userService.create({ ...formValue.value, roles: rolesValue.value });
      } else {
        await userService.update({ ...formValue.value, roles: rolesValue.value });
      }

      toast.success("Save success");
      onClickBack();
    } catch (err) {
      notification.error({ error: err });
    }
  } else toast.warning("Please fill the data remaining");
}

function onClickBack() {
  void router.push({ name: "lessor-system-user" });
}

function allowOnlyNumbersAndSpecialChars(event) {
  const allowedKeys = [8, 35, 36, 37, 39, 46, 109, 189, 191, 51]; // Backspace, End, Home, Left, Right, Delete, - and #
  const allowedNumber = /[0-9]/.test(event.key);
  //console.log(event.keyCode, event.key);
  if (!allowedKeys.includes(event.keyCode) && !allowedNumber) {
    event.preventDefault();
  }
}  

</script>

<style lang="scss">
$lisboxHeigth: calc(100vh - 22.545rem);
.ls-boxx {
  &.p-focus {
    border: 1px solid #ced4da !important;
    box-shadow: none !important;
  }
  .p-listbox-list-wrapper {
    min-height: $lisboxHeigth;
    max-height: 612px;
    // min-height: 340px;
    width: 100%;
    overflow: hidden;
    padding-block: 1rem;
    padding-inline: 1rem 1rem;
    ul {
      max-height: 100%;
      scrollbar-gutter: stable;
      overflow: auto;
      &::-webkit-scrollbar {
        width: 0.414rem;
      }

      &::-webkit-scrollbar-track {
        background: #ffffff00;
        border-radius: 8px;
      }

      &::-webkit-scrollbar-thumb {
        background-color: var(--gray-color);
        border-radius: 8px;
      }

      &::-webkit-scrollbar-thumb:hover {
        background: var(--primary-color-hover);
        border-radius: 8px;
      }
    }
  }
}
</style>
