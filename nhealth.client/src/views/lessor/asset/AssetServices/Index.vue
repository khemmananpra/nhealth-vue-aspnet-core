<template>
  <div class="login-page d-flex flex-column justify-content-center align-items-center p-5">
    <div class="n-smart-plus-box" style="width: 350px">
      <span class="tx-n">N</span>
      <span class="tx-smart">Smart</span>
      <span class="tx-plus text-danger">Plus</span>
    </div>
    <Card style="width: 350px">
      <template #content>
        <div class="btn-service-action" v-if="!!uuid">
          <div class="btn-action-content" v-if="userStore.isPermission('portal_asset_management_repair')">
            <Button @click="onRepair">
              <i class="pi pi-wrench"></i>
              <span>Repair Service</span>
            </Button>
          </div>
          <div class="btn-action-content" v-if="userStore.isPermission('portal_asset_management_pm_cal')">
            <Button @click="onPmCal">
              <i class="pi pi-cog"></i>
              <span>PM/CAL Service</span>
            </Button>
          </div>
          <div class="btn-action-content">
            <Button @click="onBorrow">
              <i class="pi pi-sync"></i>
              <span>Return Equipment</span>
            </Button>
          </div>
        </div>
        <div class="not-found" v-else>Item Not found</div>
      </template>
    </Card>
  </div>
  <!-- </NHealthPage> -->
</template>

<script setup lang="ts">
import { onBeforeMount, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { decode, encode } from "js-base64";
import { useAssetService } from "@/services/asset.service";
import { useBookingAssetService } from "@/services/borrow-asset.service";
import { toastMsg } from "@/utils";
import { useUserStore } from "@/stores/user.store";

const userStore = useUserStore();
const toast = toastMsg();

const route = useRoute();
const router = useRouter();

const assetService = useAssetService();
const borrowService = useBookingAssetService();
const uuid = ref<string | null>(null);

onBeforeMount(async () => {
  try {
    if (!!route.query?.code) {
      const code = String(route.query?.code || "");
      assetService
        .CheckExistsItem(code)
        .then((res) => {
          const { data } = res.data;

          uuid.value = data;
        })
        .catch((error: any) => {
          const {
            data: { code, message },
          } = error?.response;
          toast.error(message || "Error request fail");
        });
    }
  } catch (e) {
    //console.log( e )
  }
});

function onPmCal() {
  void router.push({ name: "lessor-asset-services-pm-cal", query: { code: uuid.value }, params: { channel: "qr" } });
}

function onRepair() {
  // void router.push({ name: "lessor-asset-services-repair", query: { code: uuid.value }, params: { channel: "qr" } });
  void router.push({ name: "lessor-asset-repair-asset-form", params: { code: uuid.value } });
}

function onBorrow() {
  borrowService
    .getBorrowAssetWaitingReturn(uuid.value || "")
    .then((res: any) => {
      const { data: borrow_trans_uuid } = res.data;
      void router.push({
        name: "lessor-borrow-follow-return",
        params: { mode: "update", param: encode(JSON.stringify({ trans_uuid: borrow_trans_uuid })) },
      });
    })
    .catch((err: any) => {
      const { message, response } = err;
      if (!!response) {
        const {
          data: { message: mes },
        } = response;

        toast.error(mes || "Error request fail");
      } else toast.error(message || "Error request fail");
      // console.log( err );
    });
}
</script>

<style lang="scss">
.n-smart-plus-box {
  display: flex;
  font-size: clamp(32px, 1.8vw, 2.6rem);
  font-weight: 600;
  align-items: baseline;
  line-height: 1.52345;
  gap: 4px;
  .tx-n {
    font-size: clamp(34px, 3vw, 3.2rem);
    font-weight: 900;
    font-family: sans-serif;
  }
}

.btn-service-action {
  display: flex;
  flex-direction: column;
  row-gap: 2rem;
  align-items: center;
  width: 100%;
  .btn-action-content {
    width: 100%;
    button {
      height: clamp(64px, 10vh, 90px);
      width: 100%;
      font-size: clamp(15px, 1vw, 1.1rem);
      align-items: center;
      column-gap: 8.3px;
    }
  }
}

.not-found {
  font-size: 1.4rem;
  font-weight: 700;
  color: #868686;
}
</style>
