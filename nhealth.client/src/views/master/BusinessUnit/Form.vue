<template>
  <NHealthPage :title="`${capitalize(mode)}  ${$t('business.unit')}`" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <div class="container-xl container-fluid">
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('business.unit.bu_name')" path="bu_name" :vee-validate="v$">
                    <InputText v-model="formValue.bu_name" :disabled="isView" placeholder="Business Unit Name" />
                  </FormField>
                </div>
                <div class="col-12 col-md-6">
                  <FormField :label="$t('business.unit.street_address')" path="street_address" :vee-validate="v$">
                    <InputText v-model="formValue.street_address" :disabled="isView" placeholder="Street Address" />
                  </FormField>
                </div>
              </div>
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('business.unit.state')" path="state" :vee-validate="v$">
                    <ThailandAddressAutocomplete v-model="formValue.state" type="province" @selectOption="onUpdateAddress" placeholder="Province" />
                  </FormField>
                </div>
                <div class="col-12 col-md-6">
                  <FormField :label="$t('business.unit.city')" path="city" :vee-validate="v$">
                    <ThailandAddressAutocomplete v-model="formValue.city" type="amphoe" @selectOption="onUpdateAddress" placeholder="City" />
                  </FormField>
                </div>
              </div>
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('business.unit.sub_district')" path="sub_district" :vee-validate="v$">
                    <ThailandAddressAutocomplete
                      v-model="formValue.sub_district"
                      type="district"
                      @selectOption="onUpdateAddress"
                      placeholder="District"
                    />
                  </FormField>
                </div>
                <div class="col-12 col-md-6">
                  <FormField :label="$t('business.unit.zip_code')" path="zip_code" :vee-validate="v$">
                    <ThailandAddressAutocomplete v-model="formValue.zip_code" type="zipcode" @selectOption="onUpdateAddress" placeholder="Zipcode" />
                  </FormField>
                </div>
              </div>
              <div class="row">
                <div class="col-12 col-md-6">
                  <FormField :label="$t('business.unit.tel_no')" path="tel_no" :vee-validate="v$">
                    <InputText
                      v-model="formValue.tel_no"
                      :disabled="isView"
                      @keydown="allowOnlyNumbersAndSpecialChars($event)"
                      placeholder="02-9999999#1234"
                      maxlength="15"
                    />
                  </FormField>
                </div>
                <div class="col-12 col-md-6">
                  <FormField :label="$t('business.unit.email')" path="email" :vee-validate="v$">
                    <InputText v-model="formValue.email" :disabled="isView" placeholder="Email" />
                  </FormField>
                </div>
              </div>
              <div class="row pt-4">
                <div class="col d-flex justify-content-end gap-3">
                  <Button :label="$t('general.save')" @click.prevent="onClickSave" v-if="mode !== 'view'" />
                  <Button :label="$t('general.cancel')" @click.prevent="onClickBack" severity="secondary" outlined />
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import ThailandAddressAutocomplete from "@/components/content/ThaiAddressAutoComplete.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useBusinessUnitService } from "@/services/business-unit.service";
import { HospitalBoarding } from "@/services/model/business.model";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { capitalize, computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const notification = useNotification();
const toast = toastMsg();
const businessUnitService = useBusinessUnitService();

const mode = ref(route.params.mode as string);
const isView = ref(mode.value === "view");
const formValue = ref<HospitalBoarding>({});
const formRules = computed<ValidationArgs<HospitalBoarding>>(() => ({
  bu_name: { required },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

async function onLoad() {
  try {
    if (mode.value !== "create") {
      const response = await businessUnitService.getById(route.params.id as string);
      formValue.value = response.data.data;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

function onUpdateAddress(address) {
  formValue.value.state = address?.province;
  formValue.value.city = address?.amphoe;
  formValue.value.sub_district = address?.district;
  formValue.value.zip_code = (address?.zipcode as string) || "non zip code";
}

async function onClickSave() {
  const valid = await v$.value.$validate();
  const validEmail = await validateEmail(formValue.value?.email as string);
  if (!validEmail) {
    toast.warning("Email Invalid");
    return;
  }
  if (valid && validEmail) {
    try {
      if (mode.value === "create") {
        await businessUnitService.create(formValue.value);
      } else {
        await businessUnitService.update(formValue.value);
      }

      toast.success("Save complete");
      onClickBack();
    } catch (err) {
      notification.error({ error: err });
    }
  }
}

function allowOnlyNumbersAndSpecialChars(event) {
  const allowedKeys = [8, 35, 36, 37, 39, 46, 109, 189, 191, 51]; // Backspace, End, Home, Left, Right, Delete, - and #
  const allowedNumber = /[0-9]/.test(event.key);
  if (!allowedKeys.includes(event.keyCode) && !allowedNumber) {
    event.preventDefault();
  }
}

function validateEmail(email: string) {
  //console.log(email, "email");
  if (email !== null && email !== "" && email !== undefined) {
    if (
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,24}))$/.test(
        email
      )
    ) {
      return true;
    } else {
      return false;
    }
  } else {
    return true;
  }
}

function onClickBack() {
  void router.push({ name: "master-business-unit" });
}
</script>
