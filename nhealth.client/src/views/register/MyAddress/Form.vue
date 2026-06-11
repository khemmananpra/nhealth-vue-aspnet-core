<template>
  <NHealthPage :title="`${$t('address.master')} - ${capitalize(mode)}`" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <div class="container-xl container-fluid">
          <div class="row">
            <div class="col-12 col-md-12">
              <FormField :label="$t('address.display_name')" path="address_name" :vee-validate="v$">
                <InputText
                  v-model="formValue.address_name"
                  :disabled="isView"
                  :placeholder="`${$t('general.input')} ${$t('address.display_name')}`"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('address.contact_name')" path="contract_name" :vee-validate="v$">
                <InputText
                  v-model="formValue.contract_name"
                  :disabled="isView"
                  :placeholder="`${$t('general.input')} ${$t('address.contact_name')}`"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('address.tel_no')" path="tel_no" :vee-validate="v$">
                <InputText
                  v-model="formValue.tel_no"
                  :disabled="isView"
                  :placeholder="`${$t('general.input')} ${$t('address.tel_no')}`"
                  @keydown="allowOnlyNumbersAndSpecialChars($event)"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-12">
              <FormField :label="$t('address.master')" path="street_address" :vee-validate="v$">
                <InputText v-model="formValue.street_address" :disabled="isView" :placeholder="`${$t('general.input')} ${$t('address.master')}`" />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('register.state')" path="state" :vee-validate="v$">
                <ThailandAddressAutocomplete
                  v-model="formValue.state"
                  type="province"
                  @selectOption="onUpdateAddress"
                  :placeholder="`${$t('general.input')} ${$t('register.state')}`"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('register.city')" path="city" :vee-validate="v$">
                <ThailandAddressAutocomplete
                  v-model="formValue.city"
                  type="amphoe"
                  @selectOption="onUpdateAddress"
                  :placeholder="`${$t('general.input')} ${$t('register.city')}`"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('register.sub_district')" path="sub_district" :vee-validate="v$">
                <ThailandAddressAutocomplete
                  v-model="formValue.sub_district"
                  type="district"
                  @selectOption="onUpdateAddress"
                  :placeholder="`${$t('general.input')} ${$t('register.sub_district')}`"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('register.zip_code')" path="zip_code" :vee-validate="v$">
                <ThailandAddressAutocomplete
                  v-model="formValue.zip_code"
                  type="zipcode"
                  @selectOption="onUpdateAddress"
                  :placeholder="`${$t('general.input')} ${$t('register.zip_code')}`"
                />
              </FormField>
            </div>
          </div>
          <div class="row pt-4">
            <div class="col d-flex justify-content-end gap-3">
              <Button :label="$t('general.save')" @click.prevent="onClickSave" v-if="mode !== 'view'" />
              <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="onClickBack" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import ThailandAddressAutocomplete from "@/components/content/ThaiAddressAutoComplete.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useDeliveryAddressService } from "@/services/delivery-address.service";
import { DeliveryAddresses } from "@/services/model/delivery-address.model";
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
const deliveryAddrService = useDeliveryAddressService();

const mode = ref(route.params.mode as string);
const isView = ref(mode.value === "view");
const formValue = ref<DeliveryAddresses>({});

const formRules = computed<ValidationArgs<DeliveryAddresses>>(() => ({
  address_name: { required },
  contract_name: { required },
  street_address: { required },
  sub_district: { required },
  city: { required },
  state: { required },
  zip_code: { required },
  tel_no: { required },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

async function onLoad() {
  try {
    if (mode.value !== "create") {
      const response = await deliveryAddrService.getById(route.params.id as string);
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
  if (valid) {
    try {
      if (mode.value === "create") {
        await deliveryAddrService.create(formValue.value);
      } else {
        await deliveryAddrService.update(formValue.value);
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
  void router.push({ name: "address-info" });
}
</script>
