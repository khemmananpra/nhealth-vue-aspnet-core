<template>
    <NHealthPage :title="`${$t(`cm.${mode}`)} ${$t('assets.draft')}`" :on-load="onLoad">
      <Card>
        <template #title></template>
        <template #content>
          <div class="container-xl container-fluid">
            <div class="row"> 
              <div class="col-12 col-sm-6 col-md-6">
                <FormField :label="$t('asset.item_no')" path="item_no" >
                  <InputText v-model="formValue.item_no" placeholder="Auto" disabled />
                </FormField>
              </div> 
              <div class="col-12 col-sm-6 col-md-6">
                <FormField :label="$t('asset.code')" path="code" :vee-validate="v$">
                  <InputText v-model="formValue.code" :placeholder="$t('asset.code', {pre:$t('cm.enter')})" :disabled="mode !== 'create'"  />
                </FormField>
              </div> 
              <div class="col col-md-6">
                <FormField :label="$t('master.type')" path="asset_type_id" >
                    <Dropdown
                        v-model="formValue.asset_type_id"
                        :options="assetTypeOption"
                        option-label="name"
                        option-value="code"
                        :placeholder="$t('master.type', {pre:$t('cm.select')})"
                        :disabled="isview"
                        style="height: 40px"
                        filter
                        reset-filter-on-hide
                        show-clear
                    />
                    </FormField>
                </div>
                <div class="col-12 col-sm-6 col-md-6">
                    <FormField :label="$t('master.category')" path="category_id" >
                    <Dropdown
                        v-model="formValue.category_id"
                        :options="categoryOptionWrap"
                        option-label="name"
                        option-value="code"
                        :placeholder="$t('master.category', {pre:$t('cm.select')})"
                        :disabled="isview"
                        style="height: 40px"
                        filter
                        reset-filter-on-hide
                        show-clear
                    />
                    </FormField>
                </div>
                <div class="col-12 col-sm-6 col-md-6">
                    <FormField :label="$t('master.brand')" path="brand_id" >
                    <Dropdown
                        v-model="formValue.brand_id"
                        :options="brandOption"
                        option-label="name"
                        option-value="code"
                        :placeholder="$t('master.brand', {pre:$t('cm.select')})"
                        :disabled="isview"
                        style="height: 40px"
                        filter
                        reset-filter-on-hide
                        show-clear
                    />
                    </FormField>
                </div>
                <div class="col-12 col-sm-6 col-md-6">
                    <FormField :label="$t('master.model')" path="model_id" >
                    <Dropdown
                        v-model="formValue.model_id"
                        :options="modelOptionWrap"
                        :placeholder="$t('master.model', {pre:$t('cm.select')})"
                        :disabled="isview"
                        option-label="name"
                        option-value="code"
                        style="height: 40px"
                        filter
                        reset-filter-on-hide
                        show-clear
                    />
                    </FormField>
                </div>
                
                <div class="col-12 col-md-6">
                    <FormField :label="$t('asset.status')" path="asset_status">
                        <Dropdown
                            v-model="formValue.asset_status"
                            optionLabel="name"
                            optionValue="code"
                            :options="assetStatusOption"
                            :placeholder="`${$t('general.choose')} ${$t('asset.status')}`"
                            style="height:40px"
                            show-clear
                        />
                    </FormField>
                </div>
                <div class="col-12 col-md-6">
                    <FormField :label="$t('asset.sku')" path="sku">
                        <InputText v-model="formValue.sku" :placeholder="$t('asset.sku', {pre:$t('cm.enter')})"  />
                    </FormField>
                </div>

                <div class="col-12 col-md-6">
                  <FormField :label="$t('asset.department')" path="department_id" >
                    <Dropdown
                      v-model="formValue.department_id"
                      optionLabel="name"
                      optionValue="code"
                      :options="departmentOption"
                      :placeholder="`${$t('general.choose')} ${$t('asset.department')}`"
                      :filter="true"
                      style="height:40px"
                      show-clear
                    />
                  </FormField>
                </div>
            </div> 
  
  
            <div class="row pt-4">
              <div class="col d-flex justify-content-start gap-3"> 
                <Button :label="$t('cm.transfer')" @click.prevent="onTransfer" :disabled="mode === 'create'" /> <!--- ปิดไปก่อนยังไม่ชัวว่าจะทำแบบไหน --->
              </div>
              <div class="col d-flex justify-content-end gap-3"> 
                <Button :label="$t('general.save')" @click.prevent="onClickSave" v-if="!isview" />
                <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="back" />
              </div>
            </div>
   
          </div>
        </template>
      </Card>
      
    </NHealthPage>
  </template>
  
  <script setup lang="ts">
  import FormField from "@/components/content/FormField.vue";
  import NHealthPage from "@/components/layout/NHealthPage.vue"; 
  
  import { useAssetService } from "@/services/asset.service";
  import { useAssetDraftService } from "@/services/asset-draft.service";
  import { useBrandService } from "@/services/brands.service";
  import { useModelService } from "@/services/model.service"; 
  import { useDepartmentService } from "@/services/department.service";
  
  import { AssetItemDraft } from "@/services/model/asset-draft.model";
  import { Option } from "@/services/model/common.model";
  import { FileItem } from "@/components/content/interface";
  
  import { useNotification } from "@/stores/notification.store";
  import { swalMsg, toastMsg } from "@/utils";
  import useVuelidate, { ValidationArgs } from "@vuelidate/core";
  import { required } from "@vuelidate/validators";
  import { capitalize, computed, ref } from "vue";
  import { useRoute, useRouter } from "vue-router";
  import moment from "moment"; 
import { assetStatusOption } from "@/model/option.static";
    const DATEFORMAT = "dd/mm/yy";
    const route = useRoute();
    const router = useRouter();
    const toast = toastMsg();
    const notification = useNotification();
    const assetService = useAssetService();
    const assetDraftService = useAssetDraftService();
    const brandService = useBrandService();
    const modelService = useModelService();
    const departmentService = useDepartmentService();
    
    const mode = ref<string>(route.params.mode as string);
    const isview = ref<boolean>(route.params.mode as string === 'view');
    
    const formValue = ref<AssetItemDraft>({});
    
    const assetTypeOption = ref<Option[]>([]);
    const categoryOption = ref<Option[]>([]);
    const brandOption = ref<Option[]>([]);
    const modelOption = ref<Option[]>([]);
    const departmentOption = ref<Option[]>([]);
    
    const formRules = computed<ValidationArgs>(() => ({
        code: { required },
        // asset_type_id: {required },
        // category_id: {required },
        // brand_id: {required },
        // model_id: {required },
    }));
    const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });
    
    const categoryOptionWrap = computed(() => {
        const filters = categoryOption.value.filter((option) => option.key === formValue.value.asset_type_id);
        if (filters.length === 1) {
            formValue.value.category_id = parseInt(String(filters[0].code!));
        }
        return filters;
    });
    
    const modelOptionWrap = computed(() => {
        const filters = modelOption.value.filter((option) => option.key === formValue.value.brand_id);
        if (filters.length === 1) {
            formValue.value.model_id = parseInt(String(filters[0].code!));
        }
        return filters;
    });
    
    async function onLoad() {
        try {
        if (mode.value !== "create" && route.params.id) {
            const response = await assetDraftService.getById(route.params.id as string);
            const { data } = response.data;
            formValue.value = data; 
        }
        
        initial();
        } catch (err) {
        notification.error({ error: err });
        }
    }
    
    async function initial(){
        const [
            assetTypeOptionRes,
            categoryOptionRes,
            brandOptionRes,
            modelOptionRes,
            departmentOptionRes,
        ] = await Promise.all([
            assetService.getAssetTypeOption(),
            assetService.getAssetCategoryOption(),
            brandService.getBrandOption(),
            modelService.getModelOption(),
            departmentService.getOption(),
        ]);
    
        assetTypeOption.value = assetTypeOptionRes.data.data;
        categoryOption.value = categoryOptionRes.data.data;
        brandOption.value = brandOptionRes.data.data;
        modelOption.value = modelOptionRes.data.data;
        departmentOption.value = departmentOptionRes.data.data;
    }
    
    async function onClickSave() {
        const valid = await v$.value.$validate();
        if( !valid ) {
            toast.warning("Please fill the data remaining");
            return;
        }
        try {
            const payload = { 
                code: formValue.value.code,  
                asset_type_id: formValue.value.asset_type_id,
                category_id: formValue.value.category_id,
                brand_id: formValue.value.brand_id,
                model_id: formValue.value.model_id,
                asset_status: formValue.value.asset_status,
                department_id: formValue.value.department_id,
                sku: formValue.value.sku,
                uuid: formValue.value.uuid || null
            }
            const result = await notification.confirm("Do you want to save it?");

            if( !!result.isDismissed ) return;

            await assetDraftService[mode.value](payload); 
            toast.success("Save Success");
            back();
        } catch (err) {
            notification.error({ error: err });
        } 
    } 
  
    async function onTransfer() {
        const form = formValue.value;
        const fillEmpty = Object.keys( form )?.filter( s => !form[s] );
        if( fillEmpty?.length > 0 ){
            fillEmpty.forEach( (e, i) => {
                const elm = document.querySelector(`#form-field-${e}`) as HTMLElement | null;
                if( !!elm ){
                    elm?.classList.add('field-not-empty');
                    i === 0 && elm?.focus();
                } 
            })

            setTimeout( () => { 
                const elm = document.querySelectorAll(`.field-not-empty`);
                elm.forEach(el => {
                    el.classList.remove('field-not-empty'); 
                });
            }, 3800 );

            notification.warn("Transfer to Asset” have require all column, Please input all column.");
            return;
        }

        try { 
            const result = await notification.confirm("Do you want to transfer it?");

            if( !!result.isDismissed ) return;
            await assetDraftService.transfer(form); 
            
            toast.success("Transfer Success");
            back();
        } catch (err) {
            notification.error({ error: err });
        }  


    }

  function back() {
    void router.push({ name: "lessor-asset-draft" });
  }
  </script>
  
  <style lang="scss">
    .field-not-empty > :first-child {
        /* styles ที่ต้องการ */
        border: 1px solid red;
    }
 
  </style>