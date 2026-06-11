<template>
  <NHealthPage title="" :on-load="onLoad" :loading="loading">
    <div class="nhealt-service-request-form" v-if="!success">
      <div class="row pt-2 pb-2">
        <div style="font-size: 32px; font-weight: 700" class="d-flex flex-column justify-content-center justify-content-sm-start">
          <span class="h2 mb-2 fw-bold text-center text-sm-start">Service Request PM/CAL System</span>
          <span class="h3 mb-0 fw-bold text-center text-sm-start">กรอกรายละเอียดการให้บริการ</span>
        </div>
      </div>
      <Card>
        <template #title ><h4 class="mb-0 px-3 py-2 fw-bold text-center text-sm-start" style="color: var(--bs-body-color)">PM/CAL Service</h4></template>
        <template #content>
          <div class="container-xl container-fluid service-request-form-layout">
            <div class="row">
              <div class="col-12 col-md-12 d-flex justify-content-center justify-content-sm-start pb-3">
                <Card style="min-height: 148px; width: 148px">
                  <template #content>
                    <img class="w-100 h-100 product-image" :src="assetImage" />
                  </template>
                </Card>
              </div>
              <div class="col-12 col-md-12 d-flex justify-content-start">
                <div class="txt-col d-flex gap-3">
                  <span>วันที่แจ้ง / Request Date :</span>
                  <span>{{ moment(requestData).format("DD/MM/YYYY HH:mm") }}</span>
                </div>
              </div>
            </div>
            <div class="row">
              <div class="col-12 col-md-6">
                <FormField label="สถานะความเร่งด่วน / Urgent status" path="urgent_status" :vee-validate="v$">
                  <Dropdown
                    v-model="formValue.urgent_status"
                    :options="urgentStatusOptions"
                    option-label="name"
                    option-value="code"
                    placeholder="Select Urgent Status"
                    :filter="false"
                    style="height: 40px"
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="ประเภท / Request Type" path="request_type" :vee-validate="v$">
                  <Dropdown
                    v-model="formValue.request_type"
                    :options="requestTypeOptions"
                    option-label="name"
                    option-value="code"
                    placeholder="Select Request Type"
                    :filter="false"
                    style="height: 40px"
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="เลขที่เครื่องมือ / Item No." path="item_no">
                  <InputText v-model="formValue.item_no" disabled />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="ID Code" path="code">
                  <InputText v-model="formValue.code" disabled />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="เลขครุภัณฑ์ / Asset ID" path="asset_id">
                  <InputText v-model="formValue.asset_id" disabled />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="ชื่ออุปกรณ์ / Asset Name" path="asset_name">
                  <InputText v-model="formValue.asset_name" disabled />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="ประเภท / Catagory" path="category_name_en">
                  <InputText v-model="formValue.category_name_en" disabled />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="ยี่ห้อ / Brand" path="brand_name_en">
                  <InputText v-model="formValue.brand_name_en" disabled />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="รุ่น / Model" path="model_name">
                  <InputText v-model="formValue.model_name" disabled />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="หมายเลขเครื่อง / Serial Number (S/N)" path="serial_no">
                  <InputText v-model="formValue.serial_no" disabled />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="ระดับความเสี่ยง / Risk level" path="risk_level">
                  <InputText v-model="formValue.risk_level" disabled />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="แผนก / Department" path="department_id" :vee-validate="v$">
                  <Dropdown
                    v-model="formValue.department_id"
                    :options="departmentOptions"
                    option-label="name"
                    option-value="code"
                    placeholder="Select Department"
                    :filter="false"
                    style="height: 40px"
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="โรงพยาบาล / Hospital" path="hospital_name_en">
                  <InputText v-model="formValue.hospital_name_en" disabled />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="ที่อยู่ / Address" path="hospital_address">
                  <InputText v-model="formValue.hospital_address" disabled />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="ชื่อผู้แจ้ง / Request Name" path="request_name">
                  <InputText v-model="formValue.request_name" disabled />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="อีเมลผู้แจ้ง / Request Email" path="request_email">
                  <InputText v-model="formValue.request_email" disabled />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="เบอร์ติดต่อ / Phone" path="request_phone" :vee-validate="v$">
                  <InputText v-model="formValue.request_phone" />
                </FormField>
              </div>
            </div>
            <div class="row pt-4">
              <div class="col-12 d-flex justify-content-end gap-3">
                <Button :label="$t('general.save')" @click.prevent="onClickSave" />
                <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="onClickBack" />
              </div>
            </div>
          </div>
        </template>
      </Card>
    </div>
    <CardService v-else>
      <div class="col-12 d-flex flex-column justify-content-center align-items-center gap-3" style="min-height: 328px">
        <h3 class="text-info fw-bold" v-if="!!ticket">Ticket No: {{ ticket }}</h3>
        <h3 class="text-success fw-bold">Successful</h3>
      </div>
    </CardService>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import CardService from "./CardService.vue";
import { useAssetService } from "@/services/asset.service";
import { useDataOptionService } from "@/services/data-options.service";
import { AssetItemsServiceInfo, AssetItemsServicePmCalRequest } from "@/services/model/asset.model";
import { Option } from "@/services/model/common.model";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { capitalize, computed, onBeforeMount, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import moment from "moment";
import { useDepartmentService } from "@/services/department.service";

const noImage = "../../../../assets/no-image.jpg";
const route = useRoute();
const router = useRouter();
const toast = toastMsg();
const notification = useNotification();
const dataOptionsService = useDataOptionService();
const assetService = useAssetService();
const departmentService = useDepartmentService();

const loading = ref<boolean>(false);

const assetImage = ref<string>(noImage);
const requestData = ref<Date>(new Date());
const assetUuid = ref<string | null>(null);
const channel = ref<string | null>(null);
const ticket = ref<string | null>(null);
const success = ref<boolean>(false);

const formValue = ref<AssetItemsServiceInfo & { urgent_status?: string; request_type?: string }>({});
const urgentStatusOptions = ref<Option[]>();
const requestTypeOptions = ref<Option[]>();
const departmentOptions = ref<Option[]>();

const formRules = computed<ValidationArgs>(() => ({
  urgent_status: { required },
  request_type: { required },
  department_id: { required },
  request_phone: { required },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

onBeforeMount(async () => {
  try {
    channel.value = String(route.params.channel || "web").toUpperCase();
    if (!!route.query?.code) {
      const code = String(route.query?.code || "");
      assetUuid.value = code;
    }
  } catch (e) {
    //console.log( e )
  }
});

async function onLoad() {
  try {
    //   if (mode.value !== 'create' && route.params.id) {
    //     const response = await assetStatusInternalService.getById(route.params.id as string);
    //     const { data } = response.data;
    //     formValue.value = data;
    //   }
    const [urgentStatusOptionRes, requestTyppeOptionRes, assetInfoRes, departmentOptionRes] = await Promise.all([
      dataOptionsService.getUrgentStatus(),
      dataOptionsService.getPmCalRequestType(),
      assetService.GetAssetItemServiceByAssetUuid(assetUuid?.value || ""),
      departmentService.getOption(),
    ]);
    urgentStatusOptions.value = urgentStatusOptionRes.data.data;
    requestTypeOptions.value = requestTyppeOptionRes.data.data;
    departmentOptions.value = departmentOptionRes.data.data;

    const { data } = assetInfoRes.data;
    formValue.value = { ...data, department_id: data.current_department_id };

    assetImage.value = !!data?.image_uuid
      ? await assetService.downloadAssetImage(data?.image_uuid || "").catch(() => {
          assetImage.value = noImage;
        })
      : assetImage.value;
  } catch (err: any) {
    const {
      data: { code, message },
    } = err?.response;
    toast.error(message || "Error request fail");
    //   notification.error({ error: err })
  }
}

async function onClickSave() {
  const valid = await v$.value.$validate();
  if (valid) {
    try {
      loading.value = true;
      const val = formValue.value;
      const dto: AssetItemsServicePmCalRequest = {
        asset_uuid: assetUuid.value,
        urgent_status: val.urgent_status,
        request_type: val.request_type,
        department_id: val.department_id,
        request_phone: val.request_phone,
        request_channel: channel.value,
      };

      assetService
        .requestPmCal(dto)
        .then((res: any) => {
          const { ticket_no, pm_cal_histpry_id } = res.data.data;

          ticket.value = ticket_no;
          setTimeout(() => {
            loading.value = false;
            success.value = true;
          }, 200);
        })
        .catch((err: any) => {
          toast.error(err?.response?.data?.message || err?.response?.message || err?.message || "Error request fail");
          loading.value = false;
        });

      //     toast.success('Save Success');
      //     onClickBack();
    } catch (err) {
      //console.log(err);
      toast.error("Error request");
    }
  } else {
    toast.error("Please fill in required fields.");
  }
}

function onClickBack() {
  void router.back();
}
</script>

<style lang="scss">
.txt-col {
  line-height: 40px;
}

.nhealt-service-request-form {
  .service-request-form-layout {
    label {
      font-weight: 600;
    }
  }
}
</style>
