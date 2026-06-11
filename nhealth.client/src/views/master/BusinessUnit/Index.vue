<template>
  <NHealthPage :title="$t('business.unit')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch title="Header" hidden-cancel-button hidden-search-button :default-collapse="false">
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('register.hospital_name')">
                <InputText v-model="formValue.hospital_name" readonly="true" />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('register.hospital_name_th')">
                <InputText v-model="formValue.hospital_name_th" readonly="true" />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-12">
              <FormField :label="$t('register.company_name')">
                <InputText v-model="formValue.company_name" readonly="true" />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('business.unit.street_address')">
                <InputText v-model="formValue.street_address" readonly="true" />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('business.unit.sub_district')">
                <InputText v-model="formValue.sub_district" readonly="true" />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('business.unit.city')">
                <InputText v-model="formValue.city" readonly="true" />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('business.unit.state')">
                <InputText v-model="formValue.state" readonly="true" />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('business.unit.zip_code')">
                <InputText v-model="formValue.zip_code" readonly="true" />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('business.unit.tel_no')">
                <InputText v-model="formValue.tel_no" readonly="true" />
              </FormField>
            </div>
          </div>
          <div class="row pt-4">
            <div class="col-6 d-flex justify-content-start gap-3">
              <Button :label="$t('general.back')" @click.prevent="onClickBack" severity="secondary" outlined />
            </div>
            <div class="col-6 d-flex justify-content-end gap-3">
              <!-- ignore -->
            </div>
          </div>
        </FormSearch>
      </div>
    </div>
    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <MyDataTable
              ref="dataTableRef"
              :search-function="search"
              hidden-view-button
              @on:add="onAdd"
              @on:edit="onEdit"
              @on:view="onView"
              @on:delete="onDelete"
            >
              <Column :header="$t('business.unit.bu_name')" field="bu_name"></Column>
              <Column :header="$t('business.unit.tel_no')" field="tel_no"></Column>
            </MyDataTable>
          </template>
        </Card>
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import FormSearch from "@/components/content/FormSearch.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useBusinessUnitService } from "@/services/business-unit.service";
import { HospitalBoarding } from "@/services/model/business.model";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { ref } from "vue";
import { useRouter } from "vue-router";

const notification = useNotification();
const toast = toastMsg();
const router = useRouter();
const businessUnitService = useBusinessUnitService();

const dataTableRef = ref<typeof MyDataTable | null>(null);
const formValue = ref<HospitalBoarding>({});

async function onLoad() {
  try {
    const response = await businessUnitService.getHospitalOnBoardingPerBu();
    formValue.value = response.data.data;
  } catch (err) {
    notification.error({ error: err });
  }
}

async function search(criteria: any) {
  const response = await businessUnitService.getList(criteria);
  return response.data;
}

function onAdd() {
  void router.push({ name: "master-business-unit-form", params: { mode: "create" } });
}

async function onEdit(row: HospitalBoarding) {
  void router.push({ name: "master-business-unit-form", params: { mode: "edit", id: row.uuid } });
}

async function onView(row: HospitalBoarding) {
  void router.push({ name: "master-business-unit-form", params: { mode: "view", id: row.uuid } });
}

async function onDelete(row: HospitalBoarding) {
  try {
    const result = await notification.deleteConfirm();
    if (result.isConfirmed) {
      await businessUnitService.deleteById(row.uuid!);

      dataTableRef.value?.search();
      toast.success("Delete complete");
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

function onClickBack() {
  void router.push({ name: "hospital-info" });
}
</script>
