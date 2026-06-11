<template>
  <NHealthPage :title="`Request`" :on-load="onLoad">
    <Card>
      <template #content>
        <div class="container-xl container-fluid">
          <div class="row">
            <div class="col-12 col-md-12">
              <FormField :label="$t('master.team.name')" path="team_name" :vee-validate="v$">
                <InputText
                  v-model="formValue.team_name"
                  :disabled="mode === 'view'"
                  :placeholder="$t('master.team.name', {pre: $t('cm.enter')})"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-12">
              <FormField :label="$t('master.team.detail')">
                <InputText
                  v-model="formValue.detail"
                  :disabled="mode === 'view'"
                  :placeholder="$t('master.team.detail', {pre: $t('cm.enter')})"
                />
              </FormField>
            </div>
          </div>

          <div class="row">
            <div class="col-12 d-flex justify-content-end gap-3">
              <Button :label="$t('general.save')" @click.prevent="onClickSave" v-if="mode !== 'view'" />
              <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="onClickBack" />
            </div>
          </div>
        </div> 
      </template>
    </Card>
    <Card>
      <template #content>
        <MyDataTable
          ref="dataTableRef"
          :title="$t('master.team.request_list')"
          hidden-all-button
          :search-function="searchVendorRequestList"
          data-key=""
        >
          <Column :header="$t('master.tb.team.name')" field="team_name" body-class="vertical-top"></Column>
          <Column :header="$t('master.tb.team.detail')" field="detail" body-class="vertical-top" style="min-width: 320px; max-width: 45%; white-space: break-spaces;"></Column>
          <Column :header="$t('master.tb.team.status')" field="status" body-class="vertical-top">
            <template #body="{ data }">
              <span class="text-capitalize">{{ data.status }}</span>
            </template>
          </Column>
          <Column :header="$t('general.master.created_by')" field="created_by" body-class="vertical-top"></Column>
          <Column :header="$t('general.master.created_date')" field="created_date" body-class="vertical-top">
            <template #body="{ data }">
              <span v-format:datetime="data.created_date"></span>
            </template>
          </Column>
          <Column :header="$t('general.master.updated_date')" field="updated_date" body-class="vertical-top text-center">
            <template #body="{ data }">
              <span v-format:datetime="data.updated_date"></span>
            </template>
          </Column>
        </MyDataTable>
      </template>
    </Card>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useTeamService } from "@/services/team.service";
import { TeamsRequestInsert } from "@/services/model/team.model";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required, email } from "@vuelidate/validators";
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const toast = toastMsg();
const notification = useNotification();
const teamService = useTeamService();
const mode = ref<string>(route.params.mode as string);
const formValue = ref<TeamsRequestInsert>({});
const formRules = computed<ValidationArgs>(() => ({
  team_name: { required },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

async function onLoad() {
  try {
    
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onClickSave() {
  const valid = await v$.value.$validate();
  if (valid) {
    try {
      await teamService.createTeamsRequest(formValue.value);
      toast.success("Save Success");
      onClickBack();
    } catch (err) {
      notification.error({ error: err });
    }
  }
}

async function searchVendorRequestList(param: any) {
  const response = await teamService.getTeamsRequestList({ ...param });
  return response.data;
}

function onClickBack() {
  void router.push({ name: "lessor-master-team" });
}

</script>

<style lang="scss">
  .vertical-top{
    vertical-align: top;
  }
</style>
