<template>
  <div class="login-page d-flex justify-content-center align-items-center p-5">
    <Card style="width: 350px; margin: 24px auto">
      <template #content>
        <form class="form d-flex flex-column" novalidate>
          <div class="container">
            <div class="row pb-3">
              <div class="col d-flex justify-content-center align-items-center">
                <!-- <Image imageStyle="height: 90px; margin: 0 auto;" src="/assets/eam_color_logo.png" /> -->
                <Image imageStyle="height: 124px; margin: 0 auto;" src="/assets/Logo_N_Health1.png" />
                <!--                <Divider layout="vertical" />-->
                <!--                <span class="mt-4 mb-0 h2 text-uppercase text-dark fw-bold">EAM</span>-->
              </div>
            </div>
            <div class="row">
              <div class="col">
                <FormField label-type="float-label" :label="$t('user.username')" path="form.username" v-model:vee-validate="v$">
                  <InputText v-model="form.username" @keyup.enter="onLogin" />
                </FormField>
              </div>
            </div>
            <div class="row">
              <div class="col">
                <FormField label-type="float-label" :label="$t('user.password')" path="form.password" v-model:vee-validate="v$">
                  <Password inputClass="w-100" v-model="form.password" :feedback="false" @keyup.enter="onLogin" />
                </FormField>
              </div>
            </div>
            <div class="row">
              <div class="col d-inline-flex justify-content-end">
                <Button text outlined severity="secondary" class="py-0 px-0" :label="$t('user.forgot.password')" @click="$router.push({ name: 'forgot-password' })" />
              </div>
            </div>
            <div class="row pt-4 pb-2">
              <div class="col d-flex justify-content-end">
                <div class="d-flex flex-column gap-2 justify-content-end">
                  <Button
                    type="button"
                    class="p-button-primary d-inline-flex align-self-end"
                    style="width: 120px"
                    @click="onLogin"
                    :label="$t('general.login')"
                  />
                  <span>
                    {{ $t("user.dont.account") }},
                    <span class="link-primary" style="cursor: pointer" @click="$router.push({ name: 'register' })">
                      {{ $t("user.general.register") }}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </template>
    </Card>
  </div>
</template>

<script lang="ts">
import { Constant } from "@/utils/constant";
import { swalMsg, toastMsg } from "@/utils";
import { useVuelidate } from "@vuelidate/core";
import { defineComponent } from "vue";
import { required } from "@vuelidate/validators";
import FormField from "@/components/content/FormField.vue";
import { useUserStore } from "@/stores/user.store";
import { LoginReq } from "@/services/model/authorization.model";
import { useAuthorizeService } from "@/services/authorization.service";
import { useNotification } from "@/stores/notification.store";

export default defineComponent({
  name: "login",
  components: { FormField },
  setup: () => ({
    v$: useVuelidate({ $lazy: true, $autoDirty: true }),
    userStore: useUserStore(),
    authorizeService: useAuthorizeService(),
    notification: useNotification(),
    toast: toastMsg(),
  }),
  validations() {
    return {
      form: {
        username: { required },
        password: { required },
      },
    };
  },
  data() {
    return {
      form: {
        username: "",
        password: "",
        system_name: "hospital_portal",
      } as LoginReq,
    };
  },
  methods: {
    async onLogin(event: MouseEvent) {
      event.preventDefault();

      const result = await this.v$.$validate();
      if (result) {
        try {
          const response = await this.authorizeService.login(this.form);
          const { is_authenticated, message, access_token } = response.data;
          if (is_authenticated) {
            this.userStore.token.value = access_token;
            this.toast.success("Login Success");
            //this.notification.success("Login Success")
            const redirect = this.$route.query?.redirect;
            if (redirect && redirect.length > 0) {
              this.$router.push(redirect);
            } else {
              this.$router.push({ name: "lessor-home" });
            }
          } else {
            swalMsg.error(message.join("<br>"));
          }
        } catch (err) {
          this.notification.error({ error: err });
        }
      }
    },
  },
});
</script>

<style lang="scss">
.login-page {
  display: flex;
  background-color: var(--secondary-color-light-3);
  //background: url(/assets/BG.jpg);
  background-size: cover;
  width: 100%;
  min-height: inherit;
}
</style>
