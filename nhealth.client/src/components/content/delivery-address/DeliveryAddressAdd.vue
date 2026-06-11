<template>
    <div class="row">
      <div class="col"> 
        <div class="container-xl container-fluid">
          <div class="row">
            <div class="col-12 col-md-12">
              <FormField label="Display Name" path="address_name" :vee-validate="v$">
                <InputText v-model="formValue.address_name" :disabled="isView" placeholder="Address Name" />
              </FormField>
            </div> 
          </div>
          <div class="row"> 
            <div class="col-12 col-md-6">
              <FormField label="Contact Name" path="contract_name" :vee-validate="v$">
                <InputText v-model="formValue.contract_name" :disabled="isView" placeholder="Contact Name" />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField label="Tel number" path="tel_no" :vee-validate="v$">
                <InputText v-model="formValue.tel_no" :disabled="isView" placeholder="Tel number" @keydown="allowOnlyNumbersAndSpecialChars($event)" />
              </FormField>
            </div> 
          </div> 
          <div class="row"> 
            <div class="col-12 col-md-12">
              <FormField label="Address" path="street_address" :vee-validate="v$">
                <InputText v-model="formValue.street_address" :disabled="isView" placeholder="Street Address" />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField label="State/Province" path="state" :vee-validate="v$">
                <ThailandAddressAutocomplete v-model="formValue.state" type="province" @selectOption="onUpdateAddress" placeholder="State/Province" />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField label="City" path="city" :vee-validate="v$">
                <ThailandAddressAutocomplete v-model="formValue.city" type="amphoe" @selectOption="onUpdateAddress" placeholder="City" />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField label="Sub District" path="sub_district" :vee-validate="v$">
                <ThailandAddressAutocomplete
                  v-model="formValue.sub_district"
                  type="district"
                  @selectOption="onUpdateAddress"
                  placeholder="District"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField label="Zipcode" path="zip_code" :vee-validate="v$">
                <ThailandAddressAutocomplete v-model="formValue.zip_code" type="zipcode" @selectOption="onUpdateAddress" placeholder="Zipcode" />
              </FormField>
            </div>
          </div>
          <div class="row pt-4">
            <div class="col d-flex justify-content-end gap-3">
              <Button :label="$t('general.save')" @click="onClickSave" />
              <Button severity="secondary" outlined :label="$t('general.cancel')" @click="onClickBack" /> 
            </div>
          </div>
        </div> 
      </div>
    </div>
</template>
  
  <script setup lang="ts">
  import FormField from "@/components/content/FormField.vue";
  import ThailandAddressAutocomplete from "@/components/content/ThaiAddressAutoComplete.vue"; 
  import { useDeliveryAddressService } from "@/services/delivery-address.service";
  import { DeliveryAddresses } from "@/services/model/delivery-address.model";
  import { useNotification } from "@/stores/notification.store";
  import { toastMsg } from "@/utils";
  import useVuelidate, { ValidationArgs } from "@vuelidate/core";
  import { required } from "@vuelidate/validators";
  import { capitalize, computed, ref } from "vue";
  import { useRoute, useRouter } from "vue-router";
  const emit = defineEmits<{
    (e: "on:close"): void | Promise<void>;
    (e: "on:add"): void | Promise<void>; 
    }>();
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
    street_address: {required},
    sub_district: {required},
    city: {required},
    state: {required},
    zip_code: {required},
    tel_no: {required}, 
  }));
  const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true }); 
  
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
        await deliveryAddrService.create(formValue.value); 
        toast.success("Save complete");
        
        emit("on:add");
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
  
  function onClickBack() {
    emit("on:close");
  }
  </script>
  