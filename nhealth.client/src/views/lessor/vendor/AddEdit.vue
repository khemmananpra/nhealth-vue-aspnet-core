<template>
  <NHealthPage :title="`Request`" :on-load="onLoad">
    <Card>
      <template #content>
        <div class="container-xl container-fluid">
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('vendor.vendor_name')" path="vendor_name" :vee-validate="v$">
                <InputText
                  v-model="formValue.vendor_name"
                  :disabled="mode === 'view'"
                  :placeholder="`${$t('general.input')} ${$t('vendor.vendor_name')}`"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12">
              <FormField :label="$t('vendor.street_address')" path="street_address" :vee-validate="v$">
                <InputText
                  v-model="formValue.street_address"
                  :disabled="mode === 'view'"
                  :placeholder="`${$t('general.input')} ${$t('register.street_address')}`"
                />
              </FormField>
            </div>
          </div>

          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('vendor.zip_code')" path="zip_code" :vee-validate="v$">
                <ThailandAddressAutocomplete
                  v-model="formValue.zip_code"
                  type="zipcode"
                  @selectOption="onUpdateAddress"
                  :placeholder="`${$t('general.input')} ${$t('register.zip_code')}`"
                  :disabled="mode === 'view'"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('vendor.state')" path="state" :vee-validate="v$">
                <ThailandAddressAutocomplete
                  v-model="formValue.state"
                  type="province"
                  @selectOption="onUpdateAddress"
                  :placeholder="`${$t('general.input')} ${$t('register.state')}`"
                  :disabled="mode === 'view'"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('vendor.city')" path="city" :vee-validate="v$">
                <ThailandAddressAutocomplete
                  v-model="formValue.city"
                  type="amphoe"
                  @selectOption="onUpdateAddress"
                  :placeholder="`${$t('general.input')} ${$t('register.city')}`"
                  :disabled="mode === 'view'"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('vendor.sub_district')" path="sub_district" :vee-validate="v$">
                <ThailandAddressAutocomplete
                  v-model="formValue.sub_district"
                  type="district"
                  @selectOption="onUpdateAddress"
                  :placeholder="`${$t('general.input')} ${$t('register.sub_district')}`"
                  :disabled="mode === 'view'"
                />
              </FormField>
            </div>
          </div>

          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('vendor.email')" path="email" :vee-validate="v$">
                <InputText v-model="formValue.email" :disabled="mode === 'view'" :placeholder="`${$t('general.input')} ${$t('vendor.email')}`" />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('vendor.tel_no')" path="tel_no" :vee-validate="v$">
                <InputText
                  v-model="formValue.tel_no"
                  :disabled="mode === 'view'"
                  @keydown="allowOnlyNumbersAndSpecialChars($event)"
                  placeholder="02-9999999#1234"
                  maxlength="15"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-12">
              <FormField :label="$t('vendor.remark')" class="mts-2">
                <textarea cols="1000" class="col-12 col-md-12" style="border: 1px solid #ced4da" rows="4" v-model="formValue.remark" />
              </FormField>
            </div>
          </div>

          <div class="row">
            <div class="col d-flex justify-content-end gap-3">
              <Button :label="$t('general.save')" @click.prevent="onClickSave" v-if="mode !== 'view'" />
              <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="onClickBack" />
            </div>
          </div>
        </div> 
      </template>
    </Card>            
    <Card>
      <template #content>
        <MyDataTable
          ref="dataTableRef"
          :search-function="searchVendorRequestList"
          hidden-view-button
          hidden-delete-button
          hidden-edit-button
          hidden-add-button
          :hiddenExportButton="true" 
          data-key
        >
          <Column :header="$t('vendor.vendor_name')" field="vendor_name"></Column>
          <Column :header="$t('vendor.status')" field="status">
            <template #body="{ data }">
              <span class="text-capitalize">{{ data.status }}</span>
            </template>
          </Column>
          <Column :header="$t('general.master.created_by')" field="created_by"></Column>
          <Column :header="$t('general.master.created_date')" field="created_date">
            <template #body="{ data }">
              <span v-format:datetime="data.created_date"></span>
            </template>
          </Column>
          <Column :header="$t('general.master.updated_date')" field="updated_date" body-class="text-center">
            <template #body="{ data }">
              <span v-format:datetime="data.updated_date"></span>
            </template>
          </Column>
        </MyDataTable>
      </template>
    </Card>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import ThailandAddressAutocomplete from "@/components/content/ThaiAddressAutoComplete.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useVendorService } from "@/services/vendor.service";
import { VendorRequestInsert } from "@/services/model/vendor.model";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required, email } from "@vuelidate/validators";
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const toast = toastMsg();
const notification = useNotification();
const vendorService = useVendorService();
const mode = ref<string>(route.params.mode as string);
const formValue = ref<VendorRequestInsert>({});
const formRules = computed<ValidationArgs>(() => ({
  vendor_name: { required },
  street_address: { required },
  sub_district: { required },
  city: { required },
  state: { required },
  zip_code: { required },
  tel_no: { required },
  email: { required, email },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

async function onLoad() {
  try {
    if (mode.value !== "create" && route.params.id) {
      const response = await vendorService.getById(route.params.id as string);
      const { data } = response.data;
      formValue.value = data;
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

function allowOnlyNumbersAndSpecialChars(event) {
  const allowedKeys = [8, 35, 36, 37, 39, 46, 109, 189, 191, 51]; // Backspace, End, Home, Left, Right, Delete, - and #
  const allowedNumber = /[0-9]/.test(event.key);
  if (!allowedKeys.includes(event.keyCode) && !allowedNumber) {
    event.preventDefault();
  }
}
async function onClickSave() {
  const valid = await v$.value.$validate();
  if (valid) {
    try {
      await vendorService.createVendorRequest(formValue.value);
      toast.success("Save Success");
      onClickBack();
    } catch (err) {
      notification.error({ error: err });
    }
  }
}
async function searchVendorRequestList(param: any) {
  const response = await vendorService.getVendorRequestList({ ...param });
  return response.data;
}

function onClickBack() {
  void router.push({ name: "lessor-master-vendor" });
}
</script>

<style></style>
