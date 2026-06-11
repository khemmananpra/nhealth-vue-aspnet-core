<template>
  <NHealthPage :title="$t('register.hospital.profile')" :on-load="onLoad">
    <div class="row">
      <div class="col-12 col-md-6">
        <FormField :label="$t('register.hospital_name')">
          <InputText v-model="formValue.hospital_name" disabled />
        </FormField>
      </div>

      <div class="col-12 col-md-6">
        <FormField :label="$t('register.hospital_name_th')">
          <InputText v-model="formValue.hospital_name_th" placeholder="Thai Hospital Name" disabled />
        </FormField>
      </div>

      <div class="col-12 col-md-12">
        <FormField :label="$t('register.company_name')">
          <InputText v-model="formValue.company_name" placeholder="Company Name" disabled />
        </FormField>
      </div>

      <div class="col-12 col-md-6">
        <FormField :label="$t('register.street_address')">
          <InputText v-model="formValue.street_address" disabled />
        </FormField>
      </div>

      <div class="col-12 col-md-6">
        <FormField :label="$t('register.state')">
          <InputText v-model="formValue.state" disabled />
        </FormField>
      </div>

      <div class="col-12 col-md-6">
        <FormField :label="$t('register.city')">
          <InputText v-model="formValue.city" disabled />
        </FormField>
      </div>
      <div class="col-12 col-md-6">
        <FormField :label="$t('register.sub_district')">
          <InputText v-model="formValue.sub_district" disabled />
        </FormField>
      </div>

      <div class="col-12 col-md-6">
        <FormField :label="$t('register.zip_code')">
          <InputText v-model="formValue.zip_code" disabled />
        </FormField>
      </div>
      <div class="col-12 col-md-6">
        <FormField :label="$t('register.tel_no')">
          <InputText v-model="formValue.tel_no" disabled />
        </FormField>
      </div>

      <div class="col-12 col-md-6">
        <FormField :label="$t('register.customer.code')">
          <InputText v-model="formValue.customer_code" disabled :placeholder="`${$t('general.input')} ${$t('register.customer.code')}`" />
        </FormField>
      </div>
      <div class="col-12 col-md-6">
        <FormField :label="$t('register.noti.return.date')">
          <InputNumber
            v-model="formValue.notification_return_date"
            :min="0"
            :max="100"
            suffix=" days"
            :placeholder="`${$t('general.input')} ${$t('register.noti.return.date')}`"
          />
        </FormField>
      </div>
    </div>
    <div class="row">
      <div class="col-12 col-md-12">
        <div class="pb-1">{{ $t("register.license_operate") }}</div>
        <template v-if="formValue.file_result && formValue.file_result.length > 0">
          <div class="card p-2">
            <table class="table border border-0 m-0">
              <thead>
                <tr>
                  <th class="border-0">File Name</th>
                  <th class="border-0" style="width: 90px">&nbsp;</th>
                </tr>
              </thead>
              <tbody>
                <template v-for="file in formValue.file_result!" :key="file.uuid">
                  <tr>
                    <td class="border-0 text-middle" style="vertical-align: middle">{{ file.file_name }}</td>
                    <td class="border-0 text-middle" style="vertical-align: middle">
                      <Button class="p-button-success p-button-sm ms-2 mt" icon="pi pi-download" @click="onLoadAttachment(file.uuid)" />
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </template>
        <template v-else>
          <div class="d-flex justify-content-center align-items-center fw-bold py-3" style="background-color: #f5f5f5; height: 45px">No Data</div>
        </template>
      </div>
    </div>
    <div class="row" v-if="!(formValue.network_group?.active?.length === 0 && formValue.network_group?.inactive?.length === 0)">
      <div class="col-12 col-md-12">
        <div class="pb-1 fw-bold">{{ $t("register.network_group") }}</div>
        <div id="networkgroup">
          <TabView v-model:activeIndex="active">
            <TabPanel header="Active">
              <div class="col-12">
                <template v-if="!!formValue.network_group?.active">
                  <div v-for="item of formValue.network_group?.active" :key="item?.uuid" class="row mt-2">
                    <div class="d-flex align-items-center gap-3 flex-wrap">
                      <Button severity="secondary" outlined class="bn-view-data" icon="pi pi-eye" @click="onLoadNetworkGroupByUuid(item?.uuid)" />
                      <h6 class="mt-3" style="line-height: 23px">{{ item?.group_name }}</h6>
                    </div>
                    <!-- <Divider class="my-2 mx-0" /> -->
                  </div>
                </template>
              </div>
            </TabPanel>
            <TabPanel header="InActive">
              <div class="col-12">
                <template v-if="!!formValue.network_group?.inactive">
                  <div v-for="item of formValue.network_group?.inactive" :key="item?.uuid" class="row mt-2">
                    <div class="d-flex align-items-center gap-3 flex-wrap">
                      <Button severity="secondary" outlined class="bn-view-data" icon="pi pi-eye" @click="onLoadNetworkGroupByUuid(item?.uuid)" />
                      <h6 class="mt-3" style="line-height: 23px">{{ item?.group_name }}</h6>
                    </div>
                  </div>
                  <!-- <Divider class="my-2 mx-0" /> -->
                </template>
              </div>
            </TabPanel>
          </TabView>
        </div>
      </div>
    </div>
    <div class="row pt-5">
      <div class="col d-inline-flex justify-content-end gap-3">
        <Button severity="secondary" outlined :label="$t('general.add.bu')" @click="onClickAddBu"></Button>
        <Button :label="$t('general.save')" @click="onClickSave"></Button>
        <!-- <Button severity="secondary" label="Change Password" @click="onClickChangePassword"></Button> -->
      </div>
    </div>
    <Dialog
      :header="$t('register.member.list')"
      v-model:visible="network_visible"
      modal
      :modal="true"
      :draggable="false"
      style="margin-top: 80px; width: 35vw"
      :breakpoints="{ '1199px': '35vw', '575px': '90vw' }"
      position="top"
      content-style="padding: .754rem;"
    >
      <div class="row">
        <MyDataTable ref="dataTableAllDevRef" hidden-header hidden-all-button :hidePaging="true" :search-function="searchAllMemberList">
          <Column :header="$t('general.no')" field="rows"> </Column>
          <Column :header="$t('register.hospital_name')" field="hospital_name"> </Column>
        </MyDataTable>
      </div>
    </Dialog>
  </NHealthPage>
</template>

<script setup lang="ts">
import { useHospitalRegisterService } from "@/services/hospital-register.service";
import { useNotification } from "@/stores/notification.store";
import { ref } from "vue";
import { HospitalRegisterRes, NetworkGroupRes } from "@/services/model/hospital-register.model";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import FormField from "@/components/content/FormField.vue";
import { useRouter } from "vue-router";
import { httpService, getDownloadfile } from "@/services";
import { toastMsg } from "@/utils";

const hospitalRegisterService = useHospitalRegisterService();
const notification = useNotification();
const router = useRouter();
const toast = toastMsg();
const formValue = ref<HospitalRegisterRes>({});
const active = ref(0);
const status = ref();
const network_visible = ref(false);
const uuid = ref();
async function onLoad() {
  try {
    const response = await hospitalRegisterService.getHospitalRegister();
    const { data } = response.data;
    formValue.value = data;
  } catch (err) {
    notification.error({ error: err });
  }
}

function onClickAddBu(event: MouseEvent) {
  event.preventDefault();
  void router.push({ name: "master-business-unit" });
}

function onClickChangePassword(event: MouseEvent) {
  event.preventDefault();
  void router.push({ name: "change-password" });
}

function onLoadAttachment(uuid?: string) {
  getDownloadfile(`api/Files/download/${uuid}`);
}

async function onClickSave() {
  //debugger;
  try {
    if (formValue.value.notification_return_date == 0) {
      toast.warning("Notification Return Date more than 0");
    } else {
      let model = {
        uuid: formValue.value.uuid,
        notification_return_date: formValue.value.notification_return_date || null,
      };
      let res = await hospitalRegisterService.notificationDate(model);
      toast.success("Save complete");
      onLoad();
    }
  } catch (error) {
    toast.error("fail");
  }
}

async function searchAllMemberList() {
  const response = await hospitalRegisterService.getNetworkGroupByUuid(uuid.value);
  return response.data;
}
function onLoadNetworkGroupByUuid(param?: string) {
  network_visible.value = true;
  uuid.value = param;
}
</script>
<style lang="scss" scoped>
:global(#networkgroup .p-tabview .p-tabview-nav li .p-tabview-nav-link:not(.p-disabled):focus) {
  outline: 0 none;
  outline-offset: 0;
  box-shadow: none !important;
}

:global(#networkgroup .p-tabview .p-tabview-nav li.p-highlight .p-tabview-nav-link) {
  background-color: #ffffff !important;
  color: #343a40 !important;
  top: 1px;
}

.scroll-custom {
  max-height: 290px;
  overflow-y: scroll;
}

.bn-view-data {
  height: 34px;
  width: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
}
#networkgroup {
  :deep(.p-tabview-nav) {
    margin-bottom: 0rem !important;
    padding-left: 0rem !important;
    .p-tabview-header {
      a.p-tabview-nav-link {
        min-width: 100px;
      }
    }
  }

  :deep(.p-tabview-panels) {
    min-height: 180px;
  }
}
</style>
