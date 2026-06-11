<template>
    <NHealthPage :title="`${capitalize(mode)} Department`" :on-load="onLoad">
      <div class="row">
        <div class="col">
          <Card>
            <template #title>&nbsp;</template>
            <template #content>
              <div class="container-xl container-fluid">
                <div class="row">
                  <div class="col col-md-6">
                    <FormField label="Sub Department Name" path="sub_department_name" :vee-validate="v$">
                      <InputText v-model="formValue.sub_department_name" :disabled="mode === 'view'" placeholder="Please input sub department name" />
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
    </NHealthPage>
  </template>
  
  <script setup lang="ts">
  import FormField from "@/components/content/FormField.vue";
  import NHealthPage from "@/components/layout/NHealthPage.vue";
  import { useSubDepartmentService } from "@/services/sub-department.service";
  import { SubDepartmentsRequest } from "@/services/model/sub-department.model";
  import { useNotification } from "@/stores/notification.store";
  import { toastMsg } from "@/utils";
  import useVuelidate, { ValidationArgs } from "@vuelidate/core";
  import { required } from "@vuelidate/validators";
  import { capitalize, computed, ref } from "vue";
  import { useRoute, useRouter } from "vue-router";
  
  const route = useRoute();
  const router = useRouter();
  const subDeptService = useSubDepartmentService();
  const notification = useNotification();
  const toast = toastMsg();
  
  const mode = ref<string>(route.params.mode as string);
  const deptId = ref<string>(route.params.dept as string);
  const formValue = ref<SubDepartmentsRequest>({});
  const formRules = computed<ValidationArgs>(() => ({
    sub_department_name: { required }
  }));
  const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });
  
  async function onLoad() {
    try {
      if (mode.value !== "create" && route.params.id) {
        const response = await subDeptService.getById(route.params.id as string);
        formValue.value = response.data.data;
      }
        
      formValue.value.department_uuid = deptId.value;
      
    } catch (err) {
      notification.error({ error: err });
    }
  }
  
  async function onClickSave() {
    const valid = await v$.value.$validate();
    if (valid) {
      try {
        if (mode.value === 'create') {
          await subDeptService.create(formValue.value)
        } else {
          await subDeptService.update(formValue.value)
        }
  
        toast.success("Save success");
        onClickBack();
      } catch (err) {
        notification.error({ error: err });
      }
    }
  }
  
  function onClickBack() {
    //void router.push({ name: "lessor-master-department" });
    void router.push({ name: "lessor-master-department-form", params: { mode: "update", id: deptId.value } });
  }
  </script>
  