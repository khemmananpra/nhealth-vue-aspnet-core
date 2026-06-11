<template>
  <NHealthDashboardPage :on-load="onLoad" style="height: max-content">
    <!-- tes -->
    <div class="row" id="tableau--dashboard">
      <div class="col-md-12 col-sm-12 mt-2">
        <Card>
          <!-- <template #header>
            <div class="row w-100 m-0 pt-4 px-4">
              <div class="col-12 col-md-6 p-0 mb-2">
                <h5 class="fw-bold link m-0">{{ $t("dashboard.utilization.device_usage") }}</h5>
              </div> 
            </div>
          </template> -->

          <template #content>
            <div class="row">
              <div class="p-3">
                <MyTableau v-if="isload" :url="tableau?.url || ''" show-full-screen-button>
                  <viz-parameter name="uuid" :value="tableau?.uuid || ''" />
                </MyTableau>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
  </NHealthDashboardPage>
</template>
<script setup lang="ts">
import { ref, onBeforeUnmount } from "vue";
import NHealthDashboardPage from "@/components/layout/NHealthDashboardPage.vue";
import MyTableau from "@/components/content/MyTableau.vue";
import { toastMsg } from "@/utils";
import { useDashboardTableauService } from "@/services/dashboard-tableau.service";
import { TableauResponse } from "@/services/model/dashboard-tableau.model";

const dashboardService = useDashboardTableauService();
const toast = toastMsg();
const tableau = ref<TableauResponse | null>(null);
const isload = ref<boolean>(false);
async function onLoad() {
  try {
    const [ticketRes] = await Promise.all([dashboardService.getManagementOverall()]);

    tableau.value = ticketRes.data.data;
    isload.value = true;
  } catch (err) {
    console.log(err);
    toast.error("get ticket fail.");
    isload.value = true;
  }
}

onBeforeUnmount(() => {
  isload.value = false;
});
</script> 
