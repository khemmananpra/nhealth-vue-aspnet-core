<template>
  <NHealthPage :title="$t('master.team.title')">
    <div class="row">
      <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
        <div class="row">
          <div class="col col-md-6">
            <FormField :label="$t('master.team.code')">
              <InputText v-model="criteriaValue.team_code" :placeholder="$t('master.team.code', {pre:$t('cm.enter')})" />
            </FormField>
          </div>
          <div class="col col-md-6">
            <FormField :label="$t('master.team.name')">
              <InputText v-model="criteriaValue.team_name" :placeholder="$t('master.team.name', {pre:$t('cm.enter')})" />
            </FormField>
          </div>
        </div>
      </FormSearch>
    </div>

    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <MyDataTable
              ref="dataTableRef"
              :search-function="search"
              @on:add="onAdd"
              hidden-view-button
              hidden-delete-button
              hidden-edit-button
              :hiddenExportButton="false"
              @on:export="onDownloadReport"
            >
              <Column :header="$t('master.tb.team.code')" field="team_code"></Column>
              <Column :header="$t('master.tb.team.name')" field="team_name"></Column>
              <Column :header="$t('cm.updated_by')" field="updated_by"></Column>
              <Column :header="$t('cm.created_date')" field="created_date">
                <template #body="{ data }">
                  <span v-format:datetime="data.created_date"></span>
                </template>
              </Column>
              <Column :header="$t('cm.updated_date')" field="updated_date" body-class="text-center">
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
import router from "@/router";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { ref } from "vue";
import { useTeamService } from "@/services/team.service";
import { TeamListReq, TeamListRes } from "@/services/model/team.model";
import { ServerPaginationRes } from "@/services/model/common.model";
import MyDataTable from "@/components/content/MyDataTable.vue";
import FormSearch from "@/components/content/FormSearch.vue";

const toast = toastMsg();
const notification = useNotification();
const teamService = useTeamService();

const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<TeamListReq>({});

async function search(params: any): Promise<ServerPaginationRes<TeamListRes>> {
  const response = await teamService.getList({ ...params, ...criteriaValue.value });
  return response.data;
}

async function clear() {
  criteriaValue.value = {};
  dataTableRef.value?.search();
  await dataTableRef.value?.search({ page_index: 0 });
}

function onAdd() {
  void router.push({ name: "lessor-master-team-request" });
}

async function onDownloadReport() {
  void teamService.downloadExcelReport(criteriaValue.value);
}
</script>
