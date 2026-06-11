<template>
  <NHealthPage title="Vendor Master">
    <div class="row">
      <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="clear">
        <div class="row">
          <div class="col col-md-6">
            <FormField :label="$t('vendor.vendor_code')">
              <InputText v-model="criteriaValue.vendor_code" :placeholder="`${$t('general.input')} ${$t('vendor.vendor_code')}`" />
            </FormField>
          </div>
          <div class="col col-md-6">
            <FormField :label="$t('vendor.vendor_name')">
              <InputText v-model="criteriaValue.vendor_name" :placeholder="`${$t('general.input')} ${$t('vendor.vendor_name')}`" />
            </FormField>
          </div>
        </div>
      </FormSearch>
    </div>

    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <MyDataTable
              ref="dataTableRef"
              :search-function="search"
              @on:add="onAdd"
              hidden-view-button
              hidden-delete-button
              hidden-edit-button
              :hiddenExportButton="false"
              @on:export="onDownloadReport"
            >
              <Column :header="$t('vendor.vendor_code')" field="vendor_code"></Column>
              <Column :header="$t('vendor.vendor_name')" field="vendor_name"></Column>
              <Column :header="$t('vendor.street_address')" field="street_address"></Column>
              <Column :header="$t('vendor.sub_district')" field="sub_district"></Column>
              <Column :header="$t('vendor.city')" field="city" ></Column>
              <Column :header="$t('vendor.state')" field="state"></Column>
              <Column :header="$t('vendor.zip_code')" field="zip_code"></Column>
              <Column :header="$t('vendor.tel_no')" field="tel_no"></Column>
              <Column :header="$t('vendor.email')" field="email"></Column>
              <Column :header="$t('general.master.updated_by')" field="updated_by"></Column>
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
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import router from "@/router";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { ref } from "vue";
import { useVendorService } from "@/services/vendor.service";
import { GetVendorListReq, Vendor } from "@/services/model/vendor.model";
import { ServerPaginationRes } from "@/services/model/common.model";
import MyDataTable from "@/components/content/MyDataTable.vue";
import FormSearch from "@/components/content/FormSearch.vue";

const toast = toastMsg();
const notification = useNotification();
const VendorService = useVendorService();

const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<GetVendorListReq>({});

async function search(params: any): Promise<ServerPaginationRes<Vendor>> {
  const response = await VendorService.getList({ ...params, ...criteriaValue.value });
  return response.data;
}

async function clear() {
  criteriaValue.value = {
    vendor_name: undefined,
    vendor_code: undefined,
  };
  dataTableRef.value?.search();
  await dataTableRef.value?.search({ page_index: 0 });
}

function onAdd() {
  void router.push({ name: "lessor-master-vendor-form", params: { mode: "create" } });
}
async function onDownloadReport() {
  let criteriaReq: GetVendorListReq = {
    vendor_name: criteriaValue.value.vendor_name,
    vendor_code: criteriaValue.value.vendor_code,
  };
  void VendorService.downloadExcelReport(criteriaReq);
}
</script>
