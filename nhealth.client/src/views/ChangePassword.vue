<template>
  <NHealthPage>
    <div class="d-flex justify-content-center align-items-center h-100">
      <div class="container-xl container-fluid" style="width: 350px">
        <div class="row">
          <div class="col">
            <FormField label="Old Password" path="oldPassword" :vee-validate="v$">
              <Password v-model="formValue.oldPassword" :feedback="false" toggleMask autocomplete="off" />
            </FormField>
          </div>
        </div>
        <div class="row">
          <div class="col">
            <FormField label="New Password" path="password" :vee-validate="v$">
              <Password v-model="formValue.password" toggleMask autocomplete="off">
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
              <Password v-model="formValue.confirmPassword" :feedback="false" toggleMask autocomplete="off" />
            </FormField>
          </div>
        </div>
        <div class="row pt-4">
          <div class="col d-inline-flex justify-content-end gap-3">
            <Button severity="secondary" outlined :label="$t('general.back')" @click="onClickBack"></Button>
            <Button :label="$t('general.save')" @click="onClickChangePassword"></Button>
          </div>
        </div>
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import { toastMsg } from "@/utils";
import { computed, ref } from "vue";
import { useAuthorizeService } from "@/services/authorization.service";
import { useNotification } from "@/stores/notification.store";
import { ChangePasswordReq } from "@/services/model/authorization.model";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { useRouter } from "vue-router";
import { helpers, maxLength, minLength, required, sameAs } from "@vuelidate/validators";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import FormField from "@/components/content/FormField.vue";

const notification = useNotification();
const toast = toastMsg();
const authorizeService = useAuthorizeService();
const router = useRouter();
const formValue = ref<ChangePasswordReq>({});
const formRules = computed<ValidationArgs>(() => ({
  oldPassword: { required },
  password: {
    required,
    minLength: minLength(8),
    maxLength: maxLength(40),
    valid: helpers.withMessage(
      "Password contains at least One Uppercase|One Lowercase|One Number and One Special Character and Character not contains spaces.",
      (value: string) => {
        if (value.length == 0) {
          return true;
        }
        const containsUppercase = /[A-Z]/.test(value);
        const containsLowercase = /[a-z]/.test(value);
        const containsNumber = /[0-9]/.test(value);
        const containsSpecial = /[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]/.test(value);
        const containsWhiteSpace = /^\S*$/.test(value);
        return containsUppercase && containsLowercase && containsNumber && containsSpecial && containsWhiteSpace;
      }
    ),
  },
  confirmPassword: {
    required,
    sameAs: sameAs(formValue.value.password),
  },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

async function onClickChangePassword(event: MouseEvent): Promise<void> {
  event.preventDefault();

  const valid = await v$.value.$validate();
  if (valid) {
    try {
      const response = await authorizeService.changePassword(formValue.value);
      if (response.data.code === 200) {
        await toast.success("Change your password success.");
        onClickBack(event);
      }
    } catch (err) {
      notification.error({ error: err });
    }
  }
}

function onClickBack(event: MouseEvent) {
  event.preventDefault();
  void router.push({ name: "profile-info" });
}
</script>
