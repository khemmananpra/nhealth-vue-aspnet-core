<template>
  <NHealthPage :title="`${capitalize(mode)} ${$t('building')}`" :on-load="onLoad">
    <Card>
      <template #title>&nbsp;</template>
      <template #content>
        <div class="container-xl container-fluid">
          <div class="row">
            <div class="col col-md-6">
              <FormField :label="$t('building.master.building_name')" path="building_name" :vee-validate="v$">
                <InputText v-model="formValue.building_name" :disabled="mode === 'view'" />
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
import { useBuildingService } from "@/services/building.service";
import { Building } from "@/services/model/building.model";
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
const buildingService = useBuildingService();

const mode = ref<string>(route.params.mode as string);

const formValue = ref<Building>({});
const formRules = computed<ValidationArgs>(() => ({
  building_name: { required },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

async function onLoad() {
  try {
    if (mode.value !== "create" && route.params.id) {
      const response = await buildingService.getById(route.params.id as string);
      const { data } = response.data;
      formValue.value = data;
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
        await buildingService.create(formValue.value);
      } else {
        await buildingService.update(formValue.value);
      }

      toast.success("Save Success");
      onClickBack();
    } catch (err) {
      notification.error({ error: err });
    }
  }
}

function onClickBack() {
  void router.push({ name: "lessor-master-building" });
}
</script>

<style></style>
