<template>
  <NHealthPage title="Building">
    <div class="row">
      <FormSearch>
        <div class="row">
          <div class="col">
            <FormField :label="this.$t('building.master.building_name')">
              <InputText v-model="criteriaValue.building_name" />
            </FormField>
          </div>
        </div>
      </FormSearch>
    </div>

    <span v-format:date="new Date()"></span>

    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <MyDataTable :search-function="search">
              <Column header="Building Name" field="building_name"></Column>
              <Column header="Updated By" field="updated_by"></Column>
              <Column header="Updated Date" field="updated_date">
                <template #body="{ data }">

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
import { ref } from "vue";
import { useBuildingService } from "@/services/building.service";
import { GetBuildingListReq, GetBuildingListRes } from "@/services/model/building.model";
import { ServerPaginationRes } from "@/services/model/common.model";
import MyDataTable from "@/components/content/MyDataTable.vue";
import FormSearch from "@/components/content/FormSearch.vue";

const buildingService = useBuildingService();

const criteriaValue = ref<GetBuildingListReq>({})

async function search(params: any): Promise<ServerPaginationRes<GetBuildingListRes>> {
  const response = await buildingService.getList({ ...params, ...criteriaValue.value })
  return response.data;
}

</script>
