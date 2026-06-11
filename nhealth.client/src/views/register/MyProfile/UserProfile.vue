<template>
  <NHealthPage :title="$t('user.profile')" :on-load="onLoad">
    <div class="row">
      <div class="col-12 col-md-6">
        <FormField :label="$t('user.user_name')">
          <InputText v-model="formValue.username" readonly />
        </FormField>
      </div>
      <div class="col-12 col-md-6">
        <FormField :label="$t('user.first_name')">
          <InputText v-model="formValue.first_name" readonly />
        </FormField>
      </div>
      <div class="col-12 col-md-6">
        <FormField :label="$t('user.last_name')">
          <InputText v-model="formValue.last_name" readonly />
        </FormField>
      </div>
      <div class="col-12 col-md-6">
        <FormField :label="$t('user.first_name_th')">
          <InputText v-model="formValue.first_name_th" readonly />
        </FormField>
      </div>
      <div class="col-12 col-md-6">
        <FormField :label="$t('user.last_name_th')">
          <InputText v-model="formValue.last_name_th" readonly />
        </FormField>
      </div>
      <div class="col-12 col-md-6">
        <FormField :label="$t('user.user_position')">
          <InputText v-model="formValue.user_position" readonly />
        </FormField>
      </div>
      <div class="col-12 col-md-6">
        <FormField :label="$t('user.tel_no')">
          <InputText v-model="formValue.tel_no" readonly />
        </FormField>
      </div>
      <div class="col-12 col-md-12">
        <FormField :label="$t('user.role_name')">
          <div class="tag-role">
            <Tag :style="{ background: 'var(--secondary-color)' }" v-for="(item, index) in formValue.roles_array">
              <span class="text-base">{{ item }}</span>
            </Tag>
          </div>
        </FormField>
      </div>
      <!-- <div class="col-12 col-md-12">
        <FormField :label="$t('user.signature')">
          <div class="d-flex w-100">
            <VueSignaturePad id="signature2" height="100px" ref="signatureRef" :options="signatureOptions" :customStyle="{...signatureStyle}"  /> 
            <div class="buttons col d-inline-flex justify-content-left">
              <button class="p-button p-component p-button-danger" @click.prevent="handleClearSignatrue">{{$t('general.clear')}}</button>
              <button class="p-button p-component p-button-primary" @click.prevent="handleSaveignatrue">{{$t('general.save')}}</button>
            </div>
          </div>
        </FormField>
      </div> -->
    </div>

    <div class="row mx-0">
      <Card class="my-signatrue px-0" >
        <template #header>
          <div class="d-flex w-100 p-1 bg-gray">
            <div class="d-flex w-50 flex-1 justify-content-start align-items-center gap-2">
              <span class="material-symbols-outlined" style="font-size: clamp(14px, .9vw, 18px);"> signature </span>
              <span class="fw-bold">{{ $t('user.signature') }}</span>
            </div> 
          </div>
        </template> 
        <template #content>
          <div class="w-100 d-flex align-items-center" :style="{...signatureStyle }">
            <template v-if="!!formValue.signature">
              <img :src="`data:image/png;base64,${formValue.signature}`" style="width: 100%; height: 100%;" />
            </template>
            <template v-else> 
              <VueSignaturePad id="signature2" height="158px" ref="signatureRef" :options="signatureOptions" /> 
            </template>
          </div>
        </template>
        <template #footer>
            <div class="d-flex gap-3 mt-1 justify-content-center justify-content-sm-end">
              <button class="p-button p-component p-button-danger" @click.prevent="handleClearSignatrue">{{$t('general.clear')}}</button>
              <button class="p-button p-component p-button-primary" @click.prevent="() => formValue.signature = null" v-if="!!formValue.signature">{{$t('general.edit')}}</button>
              <button class="p-button p-component p-button-primary" @click.prevent="handleSaveignatrue" v-else>{{$t('general.save')}}</button>
            </div>
        </template>
      </Card>
    </div>

    <div class="row pt-5">
      <div class="col d-inline-flex justify-content-end gap-3">
        <Button severity="secondary" :label="$t('general.change_pwd')" @click="onChangePassword"></Button>
        <!-- <Button severity="secondary" label="Change Password" @click="onClickChangePassword"></Button> -->
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import { useNotification } from "@/stores/notification.store";
import { ref } from "vue";
import { useUserService } from "@/services/user.service";
import { Users } from "@/services/model/user.model";

import NHealthPage from "@/components/layout/NHealthPage.vue";
import FormField from "@/components/content/FormField.vue";
import { useRouter } from "vue-router";
import { VueSignaturePad } from "vue-signature-pad";
import { toastMsg } from "@/utils";

const userService = useUserService();
const notification = useNotification();
const router = useRouter();
const toast = toastMsg();
const formValue = ref<Users>({});

const signatureRef = ref<any>(null);

const signatureOptions = {
  penColor: "#0036FD",
};

const signatureStyle = {
  border:'1px solid #ced4da',
  borderRadius: '5px',
  minHeight: '158px',
};

async function onLoad() {
  try {
    const response = await userService.getUser();
    const { data } = response.data;
    formValue.value = data;
  } catch (err) {
    notification.error({ error: err });
  }
}

function onChangePassword() {
  router.push({ name: "change-password" });
}

function handleClearSignatrue() {
  signatureRef.value?.clearSignature();
  formValue.value.signature = null;
}

async function handleSaveignatrue() {
  if (signatureRef.value && signatureRef.value.saveSignature) {
    const { isEmpty, data } = signatureRef.value?.saveSignature();
    if (!isEmpty) {
      const regex = /data:.*base64,/;
      var removeBase64 = data.replace(regex, "");
      // console.log(removeBase64, "removeBase64");
      const result = await notification.confirm("Are you sure for submit signatrue?"); 
      if( !!result?.isConfirmed ) {
        userService.updateSignatrue({ signature: removeBase64 }).then( _ => {
          formValue.value.signature = removeBase64; 
          toast.success("Save signagure done.")
        }).catch( e => {
          // console.log( e );
          notification.error({message:"Request error.", error:e});
        })
      }
    }
  } else {
    console.error("VueSignaturePad or saveSignature method is not available.");
  }
}

</script>

<style lang="scss">
.tag-role {
  display: flex;
  gap: 0.87rem;
  justify-content: flex-start;
  align-items: flex-start;
  padding-block: 2rem;
  border-radius: 5px;
  padding: 0.75rem 0.75rem;
  line-height: 1.4rem !important;
  min-height: 140px;
  border: 1px solid #ced4da;
  flex-wrap: wrap;
}

.my-signatrue {
  .p-card-header{
    --my-signatrue-bg: #e0e1e2;
    background: var(--my-signatrue-bg);
    padding-inline: 1.25rem;
    padding-block: .425rem;
    border: 1px solid var(--my-signatrue-bg);
    color: #343a40; 
    border-top-right-radius: 6px;
    border-top-left-radius: 6px;
    gap: 0.5rem;
  }
  .p-button{
    min-width: 70px;
  }
}
</style>
