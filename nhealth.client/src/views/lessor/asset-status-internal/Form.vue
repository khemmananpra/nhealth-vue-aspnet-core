<template>
  <NHealthPage :title="`${capitalize(mode)} ${$t('asset.status.internal.master')}`" :on-load="onLoad">
    <Card>
      <template #title>&nbsp;</template>
      <template #content>
        <div class="container-xl container-fluid">
          <div class="row">
            <div class="col col-md-6">
              <FormField :label="$t('asset.status.internal.name')" path="status_name" :vee-validate="v$">
                <InputText v-model="formValue.status_name" :disabled="mode === 'view'" />
              </FormField>
            </div>
            <div class="col col-md-6">
              <FormField :label="$t('asset.status.internal')" path="asset_status" :vee-validate="v$">
                <Dropdown
                  v-model="formValue.asset_status"
                  :options="assetStatusOptions"
                  option-label="name"
                  option-value="code"
                  :placeholder="`${$t('general.choose')} ${$t('asset.status.internal')}`"
                  :filter="false"
                  style="height: 40px"
                  :disabled="mode === 'view'"
                />
              </FormField>
            </div>
          </div>
          <div class="row pt-4">
            <div class="col d-flex justify-content-end gap-3">
              <Button :label="$t('general.save')" @click.prevent="onClickSave" v-if="mode !== 'view'" />
              <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="onClickBack" />
            </div>
          </div>
        </div>
      </template>
    </Card>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useAssetStatusInternalService } from "@/services/asset-status-internal.service";
import { useDataOptionService } from "@/services/data-options.service";
import { AssetStatusInternal, AssetStatusInternalReq } from "@/services/model/asset-status-internal.model";
import { Option } from "@/services/model/common.model";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { capitalize, computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const toast = toastMsg();
const notification = useNotification();
const assetStatusInternalService = useAssetStatusInternalService();
const dataOptionsService = useDataOptionService();

const mode = ref<string>(route.params.mode as string);

const formValue = ref<AssetStatusInternal>({});
const assetStatusOptions = ref<Option[]>();

const formRules = computed<ValidationArgs>(() => ({
  status_name: { required },
  asset_status: { required },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

async function onLoad() {
  try {
    if (mode.value !== "create" && route.params.id) {
      const response = await assetStatusInternalService.getById(route.params.id as string);
      const { data } = response.data;
      formValue.value = data;
    }
    const [assetStatusOptionRes] = await Promise.all([dataOptionsService.getAssetStatus()]);
    assetStatusOptions.value = assetStatusOptionRes.data.data;
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onClickSave() {
  const valid = await v$.value.$validate();
  if (valid) {
    try {
      if (mode.value === "create") {
        await assetStatusInternalService.create(formValue.value);
      } else {
        await assetStatusInternalService.update(formValue.value);
      }

      toast.success("Save Success");
      onClickBack();
    } catch (err) {
      notification.error({ error: err });
    }
  }
}

function onClickBack() {
  void router.push({ name: "lessor-master-asset-status-internal" });
}
</script>

<style></style>
