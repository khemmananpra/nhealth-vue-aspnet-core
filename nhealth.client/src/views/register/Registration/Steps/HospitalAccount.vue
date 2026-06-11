<template>
  <div class="row p-4">
    <MyToast ref="toast" ref_compoment="br" />
    <div class="col-md-12 col-sm-12 col-xs-12 d-flex flex-column">
      <FormField2 :label="$t('register.email')" :v="formValidate$" field="email" class="align-items-baseline">
        <InputText v-model="entity.email" autocomplete="off" name="email" />
      </FormField2>
      <FormField2 :label="$t('user.password')" :v="formValidate$" field="password" class="align-items-baseline">
        <Password v-model="entity.password" class="p-fluid" toggleMask autocomplete="off" :strongRegex="strongPass">
          <template #header>
            <h6>Pick a password</h6>
          </template>
          <template #footer>
            <!-- {{ sp["level"] }} -->
            <Divider />
            <p class="mt-2">Suggestions</p>
            <ul class="pl-2 ml-2 mt-0" style="line-height: 1.5">
              <li>At least one lowercase</li>
              <li>At least one uppercase</li>
              <li>At least one Symbol</li>
              <li>At least one numeric</li>
              <li>Minimum 8 characters</li>
            </ul>
          </template>
        </Password>
      </FormField2>
      <FormField2 :label="$t('user.confirm_password')" :v="formValidate$" field="confirm_password" class="align-items-baseline">
        <Password v-model="entity.confirm_password" :feedback="false" class="p-fluid" toggleMask autocomplete="off" />
      </FormField2>
      <FormField2 class="align-items-baseline mt-4">
        <div class="d-flex justify-content-between">
          <div class="d-flex justify-content-start gap-4">
            <Button
              type="button"
              severity="secondary"
              outlined
              icon="pi pi-arrow-left"
              :label="$t('general.back')"
              @click="$router.push({ name: 'login' })"
            ></Button>
          </div>
          <div class="d-flex justify-content-end gap-4">
            <Button type="button" class="p-button-primary" icon="pi pi-arrow-right" :label="$t('general.next')" @click="nextPage"></Button>
          </div>
        </div>
      </FormField2>
    </div>
  </div>
</template>

<script lang="ts">
import useVuelidate from "@vuelidate/core";
import { required, email, sameAs, helpers, minLength, maxLength } from "@vuelidate/validators";
import { swalMsg } from "@/utils";
import { computed } from "@vue/runtime-core";
import { reactive } from "vue";
import { useI18n } from "vue-i18n";
import { httpService } from "@/services";
import FormField2 from "@/components/content/FormFieldV2.vue";
import MyToast from "@/components/content/ToastAlert.vue";
import { useHospitalRegisterService } from "@/services/hospital-register.service";
export default {
  components: {
    FormField2,
    MyToast,
  },
  setup: () => {
    const { t } = useI18n();
    const hosptservice = useHospitalRegisterService();
    const Emptyentity = {
      email: null,
      password: null,
      confirm_password: null,
    } as any;
    const entity = reactive({ ...Emptyentity });
    const strongPass = "^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{8,})(?=.*[!,@,#,$,%,^,&,*,(,),-,_,+,=,\\/,\\\,|,{,},\\[,\\],;,:,<,>,?,\\.,~,`,\\,])";
    const validate = computed(() => {
      return {
        email: { required, email },
        password: {
          required,
          valid: helpers.withMessage(t("validate.inputpassword_validate"), function (value: any) {
            const containsUppercase = /[A-Z]/.test(value);
            const containsLowercase = /[a-z]/.test(value);
            const containsNumber = /[0-9]/.test(value);
            const containsSpecial = /[#?!@$%^&*-]/.test(value);
            const reg = new RegExp(strongPass);
            const containsString = reg.test(value);
            return containsString;
          }),
          minLength: minLength(8),
          maxLength: maxLength(40),
        },
        confirm_password: { required, sameAs: sameAs(entity.password) },
      };
    });
    const formValidate$ = useVuelidate(validate, entity);
    return { formValidate$, Emptyentity, entity, strongPass, hosptservice };
  },
  beforeMount() {
    Object.assign(this.entity, this.formBody);
  },
  async mounted() {
    const mes = localStorage.getItem("register-message") as any;
    localStorage.removeItem("register-message");
    if (!!mes) {
      const obj = JSON.parse(mes);
      await this.$refs.toast.show(Object.assign(obj, { life: 3000 }));
      this.$router.push({ path: "/" });
    }
    //this.$toast.add({ severity: 'success', summary: 'Success Message', detail: 'Message Content', life: 3000 });
  },
  data() {
    return {};
  },
  methods: {
    async nextPage() {
      const vm = this;
      const isFormValid = await vm.formValidate$.$validate();
      if (!isFormValid) {
        void this.$refs.toast.show({ severity: "warn", detail: "Please fill the data remaining", life: 5000 });
        return;
      } else {
        // debugger;
        const mailExists = await this.checkMailExists(this.entity.email);
        if (mailExists) {
          void this.$refs.toast.show({ severity: "warn", detail: "This email already exists.", life: 5000 });
          return;
        }
        this.$emit("next-page", { formBody: { ...this.entity }, pageIndex: 0, completePage: isFormValid });
      }
    },
    reset() {
      Object.assign(this.entity, this.Emptyentity);
      this.submitted = false;
      this.$emit("reset", this.entity);
    },
    async checkMailExists(email: any) {
      try {
        const mail = btoa(String(email));
        const res = await this.hosptservice.mailExists(mail);
        const { data: result } = res.data;
        return !result;
      } catch (error: any) {
        const {
          data: { message },
        } = error?.response;
        void this.$refs.toast.show({ severity: "error", detail: message, life: 5000 });
        throw new Error(message, error);
      }
    },
  },
};
</script>
