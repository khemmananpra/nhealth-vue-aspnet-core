<template>
  <div class="forgot-password-page d-flex justify-content-center align-items-center">
    <Card style="width: 700px">
      <template #content>
        <template v-if="isRequested">
          <div class="row d-flex flex-column gap-3">
            <div class="fs-4" :style="{ opacity: 0.4 }">Success!</div>
            <span>Please check your email to click the link to change your password.</span>
          </div>
        </template>
        <template v-else>
          <div class="container-xl">
            <div class="row d-flex flex-column gap-2">
              <div class="fs-4" :style="{ opacity: 0.4 }">Forgot your Password?</div>
              <span class="fs-5">Enter your registered email below to receive password reset instruction.</span>
            </div>
            <div class="row mt-3">
              <div class="col">
                <FormField label="Email" path="email" :vee-validate="v$">
                  <InputText type="email" v-model="formValue.email" placeholder="Enter your email" />
                </FormField>
              </div>
            </div>
            <div class="row mt-3">
              <div class="col d-flex justify-content-between">
                <Button security="secondary" outlined label="Back to Login" @click.prevent="$router.push({name:'login'})" />
                <Button
                  class="p-button-primary"
                  label="Send"
                  @click.prevent="onRecoverPassword"
                />
              </div>
            </div>
          </div>
        </template>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import { useAuthorizeService } from "@/services/authorization.service";
import { ForgotPasswordReq } from "@/services/model/authorization.model";
import { useNotification } from "@/stores/notification.store";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { computed, ref } from "vue";

const notification = useNotification();
const authorizeService = useAuthorizeService();

const isRequested = ref(false);

const formValue = ref<ForgotPasswordReq>({});
const formRules = computed<ValidationArgs<ForgotPasswordReq>>(() => ({
  email: { required }
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

async function onRecoverPassword() {
  const valid = await v$.value.$validate();
  if (valid) {
    try {
      const response = await authorizeService.forgotPassword(formValue.value);
      if (response.data.code === 200) {
        isRequested.value = true;
      }
    } catch (err) {
      notification.error({ error: err });
    }
  }
}

</script>

<style lang="scss" scoped>
.forgot-password-page {
  display: flex;
  background-color: var(--secondary-color-light-1);
  //background: url(/assets/BG.jpg);
  background-size: cover;
  width: 100%;
  min-height: inherit;
}
</style>
