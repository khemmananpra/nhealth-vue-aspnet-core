<template>
  <NHealthPage title="" :on-load="onLoad" :loading="loading">
    <div class="nhealt-service-request-form" v-if="!success">
      <div class="row pt-2 pb-2">
        <div style="font-size: 32px; font-weight: 700" class="d-flex flex-column justify-content-center justify-content-sm-start">
          <span class="h2 mb-2 fw-bold text-center text-sm-start">Service Request System</span>
          <span class="h3 mb-0 fw-bold text-center text-sm-start">กรอกรายละเอียดการส่งซ่อม</span>
        </div>
      </div>
      <Card>
        <template #title>
          <h4 class="mb-0 px-3 py-2 fw-bold text-center text-sm-start" style="color: var(--bs-body-color)">Repair Service</h4>
        </template>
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
              <div class="col-12 col-md-6 pt-1 py-3">
                <FormField label="Repair by" path="repair_by" :vee-validate="v$" label-type="custom">
                  <div class="d-flex flex-wrap align-items-center gap-4" style="row-gap: 5px !important">
                    <label class="required">Repair by</label>
                    <div class="d-flex gap-5 align-items-baseline flex-wrap flex-grow-1">
                      <div class="d-flex align-items-center gap-2">
                        <RadioButton
                          v-model="formValue.repair_by"
                          inputId="repair-nhtalth"
                          name="repair_by"
                          value="nhealth"
                          @change="formValue.repair_vendor_name = 'N Health'"
                        />
                        <label for="repair-nhtalth" class="ml-2">N Health</label>
                      </div>
                      <div class="d-flex align-items-center gap-2 flex-grow-1">
                        <RadioButton
                          v-model="formValue.repair_by"
                          inputId="repair-other"
                          name="repair_by"
                          value="other"
                          @change="formValue.repair_vendor_name = ''"
                        />
                        <label for="repair-other" class="ml-2">Other</label>
                        <InputText
                          v-model="formValue.repair_vendor_name"
                          :disabled="formValue.repair_by !== 'other'"
                          name="repair_vendor_name"
                          placeholder="Repair by name"
                          :class="`w-100 ${submited && !formValue.repair_vendor_name ? 'border border-danger' : ''}`"
                          :vee-validate="v$"
                        />
                      </div>
                    </div>
                  </div>
                </FormField>
              </div>
              <div class="col-12 col-md-6">&nbsp;</div>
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
                <FormField label="การประกัน / Status Warranty" path="in_warrantee">
                  <InputText v-model="formValue.in_warrantee" disabled />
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
                <FormField label="ชื่ออุปกรณ์ / Equipment name" path="asset_name">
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
                <FormField label="โรงพยาบาล / Hospital" path="hospital_name_en">
                  <InputText v-model="formValue.hospital_name_en" disabled />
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
              <div class="col-12 col-md-2">
                <FormField label="อาคาร / Building" path="building_name">
                  <InputText v-model="formValue.building_name" />
                </FormField>
              </div>
              <div class="col-12 col-md-2">
                <FormField label="ชั้น / Floor" path="floor">
                  <InputText v-model="formValue.floor" />
                </FormField>
              </div>
              <div class="col-12 col-md-2">
                <FormField label="ห้อง /  Room" path="room">
                  <InputText v-model="formValue.room" />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="ผู้แจ้งซ่อม / Request name" path="request_name">
                  <InputText v-model="formValue.request_name" disabled />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="อีเมลผู้แจ้งซ่อม / Request Email" path="request_email">
                  <InputText v-model="formValue.request_email" />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="เบอร์ติดต่อผู้แจ้งซ่อม / Phone" path="request_phone">
                  <InputText v-model="formValue.request_phone" />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="ตำแหน่งผู้แจ้งแจ้งซ่อม / Position" path="request_position">
                  <InputText v-model="formValue.request_position" />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="ผู้ประสานงาน / Contact Name" path="contact_name">
                  <InputText v-model="formValue.contact_name" />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="ตำแหน่งผู้ประสานงาน / Contact Position" path="contact_position">
                  <InputText v-model="formValue.contact_position" />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField label="เบอรติดต่อผู้ประสานงาน / Contact Phone" path="contact_phone">
                  <InputText v-model="formValue.contact_phone" />
                </FormField>
              </div>
              <div class="col-12 col-md-12">
                <FormField label="สาเหตุแจ้งซ่อม" path="symptom" :vee-validate="v$">
                  <Textarea rows="5" v-model="formValue.symptom" />
                </FormField>
              </div>
            </div>
            <div class="row" v-if="formValue.repair_by === 'nhealth'">
              <div class="col-12 col-md-12">
                <FormField label="แนบไฟล์  Picture  or Video">
                  <div :class="`pt-2 ${submited && checkFileCount() < 1 ? 'border border-danger' : ''}`" style="border-radius: 6px">
                    <MyFileUpload
                      ref="mainFileUploadRef"
                      :view-only="false"
                      :initial-files="[]"
                      file-type="image"
                      :upload-function="uploadImage"
                      accept-files=".jpg,.jpeg,.png,.gif,.mp4,.avi,.mov"
                      :max-file-limit="5"
                      :max-file-size="1048576 * 25"
                    >
                      <template #message>
                        <span class="text-danger" style="font-size: 0.8em">* Only JPG, PNG, GIF, MP4, AVI, MOV with max size of 25MB.</span>
                      </template>
                      <template #customContent="{ file, files, remove, removeCall }">
                        <DataTable :value="files" responsive-layout="scroll" scrollable scrollHeight="400px" class="p-datatable-small">
                          <Column header="#" :headerStyle="{ width: '60px' }">
                            <template #body="{ index }">
                              {{ index + 1 }}
                            </template>
                          </Column>
                          <Column header="Image" :headerStyle="{ width: '80px' }">
                            <template #body="{ data }">
                              <img role="presentation" :alt="data.name" :src="data.original_file?.objectURL" width="50" />
                            </template>
                          </Column>
                          <Column header="File Name">
                            <template #body="{ data }">
                              {{ data.original_file?.name }}
                            </template>
                          </Column>
                          <Column header="" style="width: 40px">
                            <template #body="{ index, data }">
                              <Button
                                icon="pi pi-times"
                                rounded
                                outlined
                                severity="danger"
                                size="small"
                                style="width: 30px !important; height: 30px !important"
                                class="px-0"
                                @click="remove(index, data, file, removeCall)"
                              />
                            </template>
                          </Column>
                        </DataTable>
                      </template>
                    </MyFileUpload>
                  </div>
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
        <h3 class="text-info fw-bold" style="line-height: 3rem" v-if="!!repair">{{ repair }}</h3>
        <h3 class="text-info fw-bold" v-if="!!ticket">Ticket No: {{ ticket }}</h3>
        <h3 class="text-success fw-bold">Successful</h3>
      </div>
    </CardService>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import CardService from "./CardService.vue";
import { useAssetService } from "@/services/asset.service";
import { useDataOptionService } from "@/services/data-options.service";
import { AssetItemsServiceInfo, AssetItemsServiceRepairRequest } from "@/services/model/asset.model";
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
//   const notification = useNotification();
const dataOptionsService = useDataOptionService();
const assetService = useAssetService();
const departmentService = useDepartmentService();

const assetImage = ref<string>(noImage);
const requestData = ref<Date>(new Date());
const assetUuid = ref<string | null>(null);
const channel = ref<string | null>(null);
const ticket = ref<string | null>(null);
const repair = ref<string | null>(null);
const success = ref<boolean>(false);

const mainFileUploadRef = ref<any>(null);
const submited = ref<boolean | null>(false);

const loading = ref<boolean>(false);

const formValue = ref<
  AssetItemsServiceInfo & {
    urgent_status?: string;
    request_type?: string;
    contact_type?: string | null;
    contact_name?: string | null;
    contact_email?: string | null;
    contact_position?: string | null;
    contact_phone?: string | null;
    symptom?: string;
    repair_by?: string;
    repair_vendor_name?: string;
  }
>({});
const urgentStatusOptions = ref<Option[]>();
const requestTypeOptions = ref<Option[]>();
const departmentOptions = ref<Option[]>();

const formRules = computed<ValidationArgs>(() => ({
  urgent_status: { required },
  request_type: { required },
  department_id: { required },
  repair_by: { required },
  symptom: { required },
  repair_vendor_name: { required }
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
    //console.log(e);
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
      dataOptionsService.getRepairRequestType(),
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
  submited.value = true;
  const valid = await v$.value.$validate();
  const files = mainFileUploadRef.value?.getFiles();
  // console.log(formValue.value, files?.length > 0);
  if (valid && (files?.length > 0 || formValue.value?.repair_by === "other")) {
    try {
      loading.value = true;
      const val = formValue.value;
      const parm: AssetItemsServiceRepairRequest = {
        asset_uuid: assetUuid.value,
        repair_by: val.repair_by,
        repair_vendor_name: val.repair_vendor_name,
        urgent_status: val.urgent_status,
        request_type: val.request_type,
        department_id: val.department_id,
        building_name: val.building_name,
        floor: val.floor,
        room: val.room,
        request_phone: val.request_phone,
        request_position: val.request_position,
        contact_name: val.contact_name,
        contact_position: val.contact_position,
        contact_phone: val.contact_phone,
        symptom: val.symptom,
        request_channel: channel.value,
        files: files?.map((file: any) => file.original_file),
      };

      const dataForm = objectToFormData(parm);

      assetService
        .requestRepair(dataForm)
        .then((res: any) => {
          const { ticket_no, asset_repair_history_id } = res.data.data;
          repair.value = parm.repair_by !== "other" ? "NHealth Service Request" : parm?.repair_vendor_name || "";
          ticket.value = ticket_no;
          setTimeout(() => {
            loading.value = false;
            success.value = true;
          }, 200);
        })
        .catch((err: any) => {
          // console.log( err );
          // const { data:{ code, message } } = err?.response;
          toast.error(err?.response?.data?.message || err?.message || "Error request fail");
          loading.value = false;
        });

      //     toast.success('Save Success');
      //     onClickBack();
    } catch (err) {
      //console.log(err);
      toast.error("Request Error");
    }
  } else {
    toast.error("Please fill in required fields.");
  }
}

function uploadImage(file: File) {
  // console.log(file);

  return new Promise((resolve, reject) => {});
}

function onClickBack() {
  void router.back();
}

function checkFileCount() {
  const files = mainFileUploadRef.value?.getFiles();
  return files?.length || 0;
}

function objectToFormData(obj: { [key: string]: any }): FormData {
  const formData = new FormData();
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const value = obj[key] || "";
      if (Array.isArray(value)) {
        for (const val of value) {
          formData.append(key, val);
        }
      } else {
        formData.append(key, value);
      }
    }
  }
  return formData;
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
