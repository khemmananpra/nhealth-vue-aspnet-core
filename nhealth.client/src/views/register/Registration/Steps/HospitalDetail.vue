<template>
  <BlockUI :blocked="blocked" fullScreen />
  <div class="row p-4 justify-content-center">
    <div class="col-md-12 col-sm-12 col-xs-12 d-flex flex-wrap">
      <FormField2 :label="$t('register.hospital_name')" :v="formValidate$" field="hospital_name" class="col-md-12 col-12">
        <InputText v-model="entity.hospital_name" name="hospital_name" />
      </FormField2>

      <FormField2 :label="$t('register.hospital_name_th')" :v="formValidate$" field="hospital_name_th" class="col-md-12 col-12">
        <InputText v-model="entity.hospital_name_th" name="hospital_name_th" />
      </FormField2>

      <FormField2 :label="$t('register.company_name')" :v="formValidate$" field="company_name" class="col-md-12 col-12">
        <InputText v-model="entity.company_name" name="company_name" />
      </FormField2>

      <FormField2 :label="$t('register.street_address')" :v="formValidate$" field="street_address" class="col-md-12 col-12">
        <InputText v-model="entity.street_address" name="street_address" />
      </FormField2>

      <FormField2 :label="$t('register.zip_code')" :v="formValidate$" field="zip_code" class="col-md-6 col-12">
        <ThailandAddressAutocomplete input="zipcode_ref" v-model="entity.zip_code" type="zipcode" @selectOption="selected" placeholder="" />
      </FormField2>

      <FormField2 :label="$t('register.state')" :v="formValidate$" field="state" class="col-md-6 col-12">
        <ThailandAddressAutocomplete input="province_ref" v-model="entity.state" type="province" @selectOption="selected" placeholder="" />
      </FormField2>

      <FormField2 :label="$t('register.city')" :v="formValidate$" field="city" class="col-md-6 col-12">
        <ThailandAddressAutocomplete input="city_ref" v-model="entity.city" type="amphoe" @selectOption="selected" placeholder="" />
      </FormField2>

      <FormField2 :label="$t('register.sub_district')" :v="formValidate$" field="sub_district" class="col-md-6 col-12">
        <ThailandAddressAutocomplete input="district_ref" v-model="entity.sub_district" type="district" @selectOption="selected" placeholder="" />
      </FormField2>

      <FormField2 :label="$t('register.tel_no')" :v="formValidate$" field="tel_no" class="col-md-6 col-12">
        <InputText v-model="entity.tel_no" @keydown="allowOnlyNumbersAndSpecialChars($event)" placeholder="02-9999999#1234" maxlength="15" />
      </FormField2>

      <FormField2 :label="$t('register.license_operate')" :v="formValidate$" field="attachment" class="col-md-12 col-12">
        <MyFileUpload
          image
          autoUpload
          multiple
          :message-infomation="messageInfomation"
          :accept="acceptFile"
          @setFiles="setImageObjectFiles"
          @uploader="onUploadImage"
          @onRemoveUploadFile="removeUploadFile"
        />
      </FormField2>

      <FormField2 class="col-md-12 col-sm-12 mt-4">
        <div class="d-flex justify-content-between gap-4">
          <div class="d-flex justify-content-start gap-4">
            <Button type="reset" severity="secondary" outlined icon="pi pi-arrow-left" :label="$t('general.back')" @click="prevPage" />
          </div>
          <div class="d-flex justify-content-end gap-4">
            <Button type="button" security="secondary" outlined icon="pi pi-times" :label="$t('general.clear')" @click="reset"></Button>
            <Button type="button" icon="pi pi-check" :label="$t('general.submit')" :disabled="uploading" @click="handleSubmit" />
          </div>
        </div>
      </FormField2>

      <MyToast ref="toast" ref_compoment="br" />

      <Dialog v-model:visible="modalEmailInformVisible" modal :closable="false" style="width: 550px">
        <template #header>
          <div class="d-inline-flex gap-3 align-items-center">
            <span class="material-symbols-outlined" style="font-size: 24px">outgoing_mail</span>
            <span class="fs-5 fw-semibold">Register Verification</span>
          </div>
        </template>
        <template #default>
          <div class="container">
            <div class="row">
              <span style="font-size: 16px"> A verification link has been sent to your email account </span>
              <span style="font-size: 16px">
                Please click on the link that has just been sent to your email account to verify your email and continue the registration process.
              </span>
            </div>
            <div class="row pt-4">
              <div class="d-flex justify-content-end">
                <!-- <Button label="Login now" text outlined @click="$router.push({ name: 'login' })" /> -->
                <Button severity="secondary" outlined label="Login now" @click="$router.push({ name: 'login' })" />
              </div>
            </div>
          </div>
        </template>
      </Dialog>
    </div>
  </div>
</template>

<script lang="ts">
import { httpService, withFileUpload, getDownloadfile } from "@/services";
import { setLoad, touch } from "@/utils";
import useVuelidate from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { computed, reactive, ref, watch } from "@vue/runtime-core";

import ThailandAddressAutocomplete from "@/components/content/ThaiAddressAutoComplete.vue";
import MyFileUpload from "@/components/content/UploadFormV2.vue";
import FormField2 from "@/components/content/FormFieldV2.vue";
import { RegisterModel } from "@/model/RegisterModel";
import MyToast from "@/components/content/ToastAlert.vue";
import BlockUI from "primevue/blockui";
export default {
  name: "hospital-detail",
  components: {
    ThailandAddressAutocomplete,
    MyFileUpload,
    FormField2,
    MyToast,
  },
  props: {
    formBody: Object,
  },
  setup: () => {
    const acceptFile = "image/*,.pdf,.bmp";
    const validate = computed(() => {
      return {
        // hospital_code:{required},
        hospital_name: { required },
        hospital_name_th: { required },
        company_name: { required },
        street_address: { required },
        city: { required },
        state: { required },
        sub_district: { required },
        zip_code: { required },
        tel_no: { required },
        //attachment: { required },
      };
    });
    const formValidate$ = useVuelidate();
    const submited = ref(false);
    const uploading = ref(false);
    const messageInfomation = ["* Maximum upload size 3 MB.", "* JPG, PNG, BMP, PDF", "* Image Size 640*640 px (Recommend 1000 px)"];
    return { formValidate$, validate, acceptFile, submited, uploading, messageInfomation };
  },
  data() {
    return {
      submitted: false,
      blocked: false,
      entity: {} as RegisterModel,
      licenseOperate: [],
      imageObjectFiles: {},
      maxfile_size: 50000000,
      modalEmailInformVisible: false,
    };
  },
  watch: {},
  computed: {},
  beforeCreate() {
    // this.formBody['confirm_password']= "P@ssw0rd";
    // this.formBody['password']= "P@ssw0rd";
    // this.formBody['email'] = "admin@v.com";
    ///console.log(this.formBody);
    if (!this.formBody?.email) this.$router.push({ name: "register-hospital-account" });
  },
  beforeMount() {
    //this.entity = { ...( {} as RegisterModel) };
    this.entity = reactive({});
    this.formValidate$ = useVuelidate(this.validate, this.entity);
    watch(() => [{ ...this.entity }, this.formValidate$], touch);
  },
  async mounted() {
    // this.entity.state = "กรุงเทพมหานคร";
    // this.entity.city = "พระนคร";
    // this.entity.sub_district = "ชนะสงคราม";
    // this.entity.zip_code = "10200";
    // this.entity.tel_no = "020020102";
    // this.entity.hospital_name = "ดาราม2";
    // this.entity.street_address = "12/56 ม.4 ถนนศรีดาราม"
  },
  methods: {
    allowOnlyNumbersAndSpecialChars(event) {
      const allowedKeys = [8, 35, 36, 37, 39, 46, 109, 189, 191, 51]; // Backspace, End, Home, Left, Right, Delete, - and #
      const allowedNumber = /[0-9]/.test(event.key);
      //console.log(event.keyCode, event.key);
      if (!allowedKeys.includes(event.keyCode) && !allowedNumber) {
        event.preventDefault();
      }
    },
    uploadRemove(e) {
      setLoad(false);
      let fileName = e.file.name;
      httpService.post("api/HospitalRegister/RemoveFile", { license_operate: this.entity.license_operate, file: fileName });
      this.entity.license_operate = e.files.length > 0 ? this.entity.license_operate : null;
    },
    selected(address) {
      if (address && typeof address === "object") {
        this.entity.state = address?.province;
        this.entity.city = address?.amphoe;
        this.entity.sub_district = address?.district;
        this.entity.zip_code = (address?.zipcode as String) || "non zip code";
      }
    },
    async handleSubmit() {
      const result = await this.formValidate$.$validate();
      this.submited = true;
      this.entity.attachment = [...this.licenseOperate];
      if (!result) {
        this.$refs.toast.show({ severity: "warn", detail: "Please fill the data remaining", life: 5000 });
        return;
      } else {
        this.blocked = true;
        const payload = Object.assign(this.formBody, this.entity);
        //console.log(payload);
        let res = await httpService.post<any, any>("api/HospitalRegister", payload, {
          popupError: false,
          loadingText: this.$t("general.waiting_process"),
        } as any);
        if (res?.result) {
          const toastConfig = { severity: "success", detail: "Hospital register success.", life: 1000 };
          localStorage.setItem("register-message", JSON.stringify(toastConfig));
          await this.$refs.toast.show(toastConfig);

          this.modalEmailInformVisible = true;
          this.blocked = false;
        } else {
          this.$refs.toast.show({ severity: "error", detail: res.message, life: 5000 });
          this.blocked = false;
          throw new Error(res?.message || "Error");
        }
      }
    },

    prevPage() {
      this.$emit("prev-page", { pageIndex: 1 });
    },

    complete() {
      this.$emit("complete");
    },

    async reset(): Promise<void> {
      this.submited = false;

      //const tm = {...RegisterModelDefalut};
      //this.entity = { ...( {} as RegisterModel) };
      this.entity = {};

      setTimeout(async () => {
        await this.formValidate$.$reset();
      }, 100);
    },

    setImageObjectFiles(event) {
      this.imageObjectFiles = event;
    },

    async onUploadImage(formData) {
      return httpService.post("api/HospitalRegister/Upload", formData, { ...withFileUpload, load: false } as any).then((res) => {
        const data = res?.data;
        if (!!data) {
          const file_uuid = data?.file_result?.map((m) => ({ file_uuid: m.uuid }));
          this.licenseOperate = [...this.licenseOperate, ...file_uuid];
        }

        return res;
      });
    },

    async removeUploadFile(e) {
      const uuid = e.file?.uuid;
      const index = this.licenseOperate?.findIndex((f) => f.file_uuid == uuid);
      this.licenseOperate.splice(index, 1);
      httpService.delete(`api/HospitalRegister/RemoveFile/${uuid}`, { load: false } as any);
    },
  },
};
</script>
<style lang="scss" scoped>
div[data-v-09939685] {
  .p-dropdown:not(.p-disabled).p-focus {
    box-shadow: 0 0 0 0.1rem #066a92 !important;
  }
  .p-invalid .p-dropdown:not(.p-disabled).p-focus {
    box-shadow: 0 0 0 0.1rem #ea002b !important;
  }

  input:read-only {
    background-color: #dcdee1 !important;
  }

  .p-autocomplete-panel .p-autocomplete-items .p-autocomplete-item {
    font-family: monospace;
  }
}
// ::v-deep(.p-fileupload-buttonbar){
//   display: none !important;
// }
// ::v-deep(.p-fileupload-content){
//   border-width: 4px !important;
// }
</style>
