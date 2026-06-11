<template>
  <NHealthPage :title="`${capitalize(mode)} ${$t('internal.approval.master')}`" :on-load="onLoad" class="nhealth-internal-approval">
    <div class="row gap-3">
      <Card>
        <template #title>&nbsp;</template>
        <template #content>
          <div class="container-xl container-fluid">
            <div class="col-4 d-flex flex-column flex-md-row flex-wrap flex-md-nowrap gap-2">
              <div class="d-flex col-12 col-md-5 flex-grow-1">
                <FormField :label="$t('internal.approval.type')" path="approval_type" :vee-validate="v$">
                  <Dropdown
                    v-model="formValue.approval_type"
                    optionValue="code"
                    optionLabel="name"
                    placeholder="Select Approval Type"
                    :options="ApprovalTypeOption"
                    :disabled="mode !== 'create'"
                  />
                </FormField>
              </div>
            </div>
          </div>
        </template>
      </Card>
      <Card>
        <template #title>&nbsp;</template>
        <template #content>
          <div class="container-xl container-fluid">
            <div class="row">
              <DataTable
                :value="rolesOption"
                dataKey="uuid"
                tableStyle="min-width: 100%"
                scrollable
                scrollHeight="400px"
                :class="[{ 'border border-danger': summited && approvalSequence?.length < 1 }]"
                :disabled="true"
              >
                <Column :header="$t('internal.approval.sequence')">
                  <template #body="{ data, index }">
                    {{ index + 1 }}
                  </template>
                </Column>
                <Column field="role_name" :header="$t('internal.approval.role')">
                  <template #body="{ data, index }">
                    {{ roleName(data.code) }}
                  </template>
                </Column>
              </DataTable>
            </div>
          </div>
        </template>
      </Card>
    </div>
    <div class="row">
      <div class="col d-flex justify-content-end gap-3 p-0">
        <Button :label="$t('general.save')" @click.prevent="onClickSave" v-if="mode !== 'view'" />
        <Button severity="secondary" outlined :label="$t('general.cancel')" @click="onClickBack" />
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";

import NHealthPage from "@/components/layout/NHealthPage.vue";
import { InternalApprovalReq, InternalApproval } from "@/services/model/internal-approval.model";

import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required, email } from "@vuelidate/validators";
import { capitalize, computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Option } from "@/services/model/common.model";
import { useIntalnalApprovalService } from "@/services/internal-approval.service";
import { useRoleservice } from "@/services/roles.service";
import { useDataOptionService } from "@/services/data-options.service";

const route = useRoute();
const router = useRouter();

const internalApproveService = useIntalnalApprovalService();
const dataOptionsService = useDataOptionService();
const roleService = useRoleservice();

const notification = useNotification();
const toast = toastMsg();

const mode = ref<string>(route.params.mode as string);
const formValue = ref<InternalApproval>({});
const approvalSequence = ref<InternalApproval[]>([]);
const approvalTypeAdded = ref<string[]>([]);

const formRules = computed<ValidationArgs>(() => ({
  role_id: { required },
  approval_type: { required },
}));

const summited = ref<boolean>(false);
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

const roleOptionWrap = computed<Option[]>(() => {
  if (approvalSequence.value.length > 0) {
    let a = rolesOption.value
      .map((m) => ({
        ...m,
        disabled: !!approvalSequence.value.find((d) => d.role_id == m.code),
      }))
      .filter((f) => !f.disabled);

    return a;
  } else {
    return rolesOption.value;
  }
});
const customSort = (a, b) => {
  if (a.name === "HOD Approve" && b.name !== "HOD Approve") {
    return -1;
  } else if (a.name !== "HOD Approve" && b.name === "HOD Approve") {
    return 1;
  } else {
    return 0;
  }
};
const ApprovalTypeOption = ref<Option[]>([]);
const rolesOption = ref<Option[]>([]);
async function onLoad() {
  try {
    const [rolesOptionReq, ApprovalTypeOptionReq, approvalTypeAddedReq] = await Promise.all([
      dataOptionsService.getApprovalRent(),
      dataOptionsService.getApproveType(),
      internalApproveService.approvalAdded(),
    ]);
    rolesOption.value = rolesOptionReq.data.data;
    rolesOption.value.sort(customSort);

    ApprovalTypeOption.value = ApprovalTypeOptionReq.data.data;
    approvalTypeAdded.value = approvalTypeAddedReq.data.data;

    if (mode.value !== "create" && route.params.id) {
      const response = await internalApproveService.getWithApprovalType(route.params.id as string);
      const { data } = response.data;

      formValue.value = { ...formValue.value, ...data[0] };
      approvalSequence.value = data;
      summited.value = true;
    } else {
      ApprovalTypeOption.value = ApprovalTypeOption.value.filter((d) => !approvalTypeAdded.value.includes(String(d.code)));

      if (ApprovalTypeOption.value.length == 1) formValue.value.approval_type = ApprovalTypeOption.value[0].code;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onClickSave() {
  summited.value = true;
  //if (!approvalSequence.value.length > 0) {
  try {
    //const dto = approvalSequence.value.map((m, index) => ({ ...m, approval_type: formValue.value.approval_type, approval_sequence: index + 1 }));
    approvalSequence.value = [];
    rolesOption.value.forEach((value, index) => {
      approvalSequence.value.push({
        approval_type: formValue.value.approval_type,
        role_id: Number(value.code),
        approval_sequence: index + 1,
        uuid: undefined,
      });
    });
    const dto = approvalSequence.value;
    if (mode.value === "create") {
      await internalApproveService.create({ source: dto });
    } else {
      await internalApproveService.update({ source: dto });
    }
    toast.success("Save success");
    onClickBack();
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onClickAdd() {
  const valid = await v$.value.$validate();
  if (valid) {
    const f = { ...formValue.value };
    approvalSequence.value = [...approvalSequence.value, f];

    v$.value.$reset();
  }
}

function roleName(role_id?: number) {
  const e = rolesOption.value.find((f) => f.code == String(role_id));
  return e?.name;
}

function onClickBack() {
  void router.push({ name: "lessor-master-internal-approval" });
}

function onRemoveSequence(data, index) {
  approvalSequence.value.splice(index, 1);

  // console.log(formValue.value);
  formValue.value.role_id = undefined;
  v$.value.$reset();
}
</script>

<style lang="scss">
.nhealth-internal-approval .p-datatable tr:nth-child(1) th:nth-last-child(1),
.nhealth-internal-approval .p-datatable .p-datatable-tbody tr td:nth-last-child(1) {
  width: 90px !important;
}
.p-datatable tr:nth-child(1) th:nth-child(1) {
  width: 120px !important;
}
</style>
