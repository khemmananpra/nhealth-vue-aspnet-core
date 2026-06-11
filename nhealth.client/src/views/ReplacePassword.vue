<template>
  <div class="replace-password-page d-flex justify-content-center align-items-center">
    <Card style="width: 550px">
      <template #content>
        <template v-if="resendFlag">
          <div class="m-2" style="font-size: 6rem; font-weight: 100; line-height: 1">
            <i class="pi pi-exclamation-circle text-primary" style="font-size: clamp(4rem, 5.9vw, 12.8rem)"></i>
          </div>
          <p style="font-weight: 600; color: #6e738d">Please check your email.</p>
        </template>
        <template v-else>
        <div v-if="isValidated">
          <div v-if="isError">
            <div class="row">
              <div class="d-flex align-items-center gap-2">
                <div class="m-2" style="font-size: 3rem; font-weight: 100; line-height: 1">
                  <i class="pi pi-times-circle text-danger" style="font-size: 3rem"></i>
                </div>
                <div class="fs-3">{{ messageHeader }}</div>
              </div>
            </div>
            <div class="d-flex mt-3 justify-content-center" v-if="isExpired">
              <span style="font-weight: 600; color: #6e738d">{{ message }}</span>
            </div>
            <div class="d-flex flex-column align-items-end" v-if="isExpired">
              <Divider />
              <Button class="btn-warn" label="resend" @click="resendTokenProtal" />
            </div>
          </div>
          <div v-else>
            <div class="row">
              <div class="col">
                <FormField label="New Password" path="password" :vee-validate="v$">
                  <Password v-model="formValue.password" class="p-fluid" toggleMask autocomplete="off">
                    <template #header>
                      <h6>Pick a password</h6>
                    </template>
                    <template #footer="sp">
                      {{ sp["level"] }}
                      <Divider />
                      <p class="mt-2">Suggestions</p>
                      <ul class="pl-2 ml-2 mt-0" style="line-height: 1.5">
                        <li>At least one lowercase</li>
                        <li>At least one uppercase</li>
                        <li>At least one Symbol</li>
                        <li>At least one numeric</li>
                        <li>Minimum 8 characters</li>
                      </ul>
                    </template>
                  </Password>
                </FormField>
              </div>
            </div>
            <div class="row">
              <div class="col">
                <FormField label="Confirm Password" path="confirmPassword" :vee-validate="v$">
                  <Password v-model="formValue.confirmPassword" :feedback="false" class="p-fluid" toggleMask
                    autocomplete="off" />
                </FormField>
              </div>
            </div>
            <div class="row mt-3">
              <div class="col d-inline-flex justify-content-end">
                <Button class="p-button-primary" label="Set Password" @click.prevent="onClickReplacePassword"></Button>
              </div>
            </div>
          </div>
        </div></template>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import { useAuthorizeService } from "@/services/authorization.service";
import { ResetPasswordReq } from "@/services/model/authorization.model";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { helpers, maxLength, minLength, required, sameAs } from "@vuelidate/validators";
import { AxiosError, AxiosResponse } from "axios";
import { ServerResponse } from "@/services/model/common.model";
import { computed, onBeforeMount, ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const token = ref("");
const notification = useNotification();
const toast = toastMsg();
const authorizeService = useAuthorizeService();
const messageHeader = ref("");
const message = ref("Waiting Confirm register.");
const isValidated = ref(false);
const isExpired = ref(false);
const isError = ref(false);
const resendFlag = ref(false);
const formValue = ref<ResetPasswordReq>({});
const formRules = computed<ValidationArgs<ResetPasswordReq>>(() => ({
  password: {
    required,
    valid: helpers.withMessage(
      "Password contains at least One Uppercase, One Lowercase, One Number and One Special Character not contains spaces.",
      function (value: any) {
        const containsUppercase = /[A-Z]/.test(value);
        const containsLowercase = /[a-z]/.test(value);
        const containsNumber = /[0-9]/.test(value);
        const containsSpecial = /[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]/.test(value);
        const containsWhiteSpace = /^\S*$/.test(value);
        return containsUppercase && containsLowercase && containsNumber && containsSpecial && containsWhiteSpace;
      }
    ),
    minLength: minLength(8),
    maxLength: maxLength(40),
  },
  confirmPassword: {
    required,
    sameAs: sameAs(formValue.value.password, "New Password"),
  },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

onBeforeMount(async () => {
  formValue.value.token = route.params.token as string;
});

async function onClickReplacePassword() {
  const valid = await v$.value.$validate();
  if (valid) {
    try {
      await authorizeService.resetPassword(formValue.value);

      toast.success("Replace your password success");
      void router.push({ name: "home" });
    } catch (err) {
      notification.error({ error: err });
    }
  }
}

onMounted(async () => {
  await onLoad();
});

async function onLoad() {
  try {
    token.value = formValue.value.token!;
    await authorizeService.verifyToken({ token: token.value });
    // await hospitalRegisterService.confirm({ token: token.value });
    // messageHeader.value = "Registration is confirmed";
    // message.value = "Registration has been confirmed. Please wait for the administrator to confirm again.";
    // isSuccess.value = true;
  } catch (err) {
    if (err instanceof AxiosError) {
      const { data } = err.response as AxiosResponse<ServerResponse<any>>;
      isError.value = true;
      if (data.code === 405) {
        messageHeader.value = "Token Expire";
        message.value = "The token has expired. Please click resend to receive a new link.";
        isExpired.value = true;
      } else {
        messageHeader.value = "Token not found";
        message.value = "Token not found";
      }
    }
  } finally {
    isValidated.value = true;
  }

  // confirmFlag.value = true;
}

async function resendTokenProtal() {
  try {
    await authorizeService.resendTokenPortal({ token: token.value });
    resendFlag.value = true;
  } catch (err) {
    notification.error({ error: err });
  }
}

</script>

<style lang="scss" scoped>
.replace-password-page {
  display: flex;
  background-color: var(--secondary-color-light-1);
  //background: url(/assets/BG.jpg);
  background-size: cover;
  width: 100%;
  min-height: inherit;
}
</style>
