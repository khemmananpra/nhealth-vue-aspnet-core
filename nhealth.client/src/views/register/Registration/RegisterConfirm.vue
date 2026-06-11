<template>
  <div class="register-confirm-page d-flex justify-content-center align-items-center">
    <Card style="width: 650px">
      <template #content>
        <template v-if="resendFlag">
          <div class="m-2" style="font-size: 6rem; font-weight: 100; line-height: 1" v-show="confirmFlag">
            <i class="pi pi-exclamation-circle text-primary" style="font-size: clamp(4rem, 5.9vw, 12.8rem)"></i>
          </div>
          <p style="font-weight: 600; color: #6e738d">Please check your email.</p>
        </template>
        <template v-else>
          <div class="row">
            <div class="d-flex align-items-top gap-2" v-show="confirmFlag">
              <div class="m-2" style="font-size: 3rem; font-weight: 100; line-height: 1">
                <i v-if="processStatus === PROCESS_STATUS.PENDING" class="pi pi-hourglass" style="font-size: 3rem; color: #e99944" ></i>
                <i v-if="processStatus === PROCESS_STATUS.SUCCESS" class="pi pi-check-circle" style="font-size: 3rem; color: #2ecb2e" ></i>
                <i v-if="processStatus === PROCESS_STATUS.FAILED" class="pi pi-times-circle text-danger" style="font-size: 3rem" ></i>
              </div> 
              <div style="display: flex; flex-direction: column;">
                <span class="fs-3" style="padding-top: 0.9rem;">{{ messageHeader }} </span>
                <div class="d-flex mt-3 justify-content-start">
                  <span style="font-weight: 600; color: #6e738d; padding-left: 0.2rem;">{{ message }}</span>
                </div>
              </div>
            </div>
          </div>


          <div class="d-flex flex-column align-items-end" v-if="isExpired">
            <Divider />

            <Button class="btn-warn" label="resend" @click="resend" />
          </div>
        </template>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { useHospitalRegisterService } from "@/services/hospital-register.service";
import { ServerResponse } from "@/services/model/common.model";
import { useNotification } from "@/stores/notification.store";
import { AxiosError, AxiosResponse } from "axios";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
const PROCESS_STATUS = {
  PENDING: "PENDING",
  SUCCESS: "SUCCESS",
  FAILED: "FAILED",
};
const route = useRoute();
const token = ref("");
const hospitalRegisterService = useHospitalRegisterService();
const notification = useNotification();

const resendFlag = ref(false);
const confirmFlag = ref(false);
const processStatus = ref(PROCESS_STATUS.PENDING);
const isExpired = ref(false);
const messageHeader = ref("Checking confirmation");
const message = ref("...");




onMounted(async () => {
  await onLoad();
});

async function onLoad() {
  try {
    token.value = route.params.token as string;
    setTimeout( ()=>{ 
      message.value = "Waiting Confirm register. Please wait a moment."; 
    }, 400);

    await hospitalRegisterService.confirm({ token: token.value });
    // processStatus.value = true;
    setTimeout( ()=>{ 
      messageHeader.value = "Registration is confirmed";
      message.value = "Registration has been confirmed. Please wait for the administrator to confirm again.";
      processStatus.value = PROCESS_STATUS.SUCCESS 
    }, 800);
  } catch (err) {
    if (err instanceof AxiosError) {
      const { data } = err.response as AxiosResponse<ServerResponse<any>>;
      setTimeout( ()=>{ 
        if (data.code === 405) {
          messageHeader.value = "Token Expire";
          message.value = "The token has expired. Please click resend to receive a new link.";
          isExpired.value = true;
        } else {
          messageHeader.value = "Token not found";
          message.value = "Token not found";
        }
        processStatus.value = PROCESS_STATUS.FAILED
      }, 800);
    } 

  }

  confirmFlag.value = true;
}

async function resend() {
  try {
    await hospitalRegisterService.resend({ token: token.value });
    resendFlag.value = true;
  } catch (err) {
    notification.error({ error: err });
  }
}
</script>

<style lang="scss">
.register-confirm-page {
  display: flex;
  background-color: var(--secondary-color-light-1);
  //background: url(/assets/BG.jpg);
  background-size: cover;
  width: 100%;
  min-height: inherit;
}
</style>