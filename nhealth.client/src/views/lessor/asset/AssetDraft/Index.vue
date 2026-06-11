<template>
    <NHealthPage :title="$t('asset.asset_draft')" :on-load="onLoad">
      <!-- header -->
      <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="onClickClear">
        <div class="row">
          <div class="col">
            <div class="container-xl container-fluid">
              <div class="row">
                
                <div class="col-12 col-md-4">
                  <FormField :label="$t('asset.item_no')">
                    <InputText v-model="formValue.item_no" :placeholder="`${$t('general.input')} ${$t('asset.item_no')}`" />
                  </FormField>
                </div>

                <div class="col-12 col-md-4">
                  <FormField :label="$t('asset.code')">
                    <InputText v-model="formValue.code" :placeholder="`${$t('general.input')} ${$t('asset.code')}`" />
                  </FormField>
                </div> 

                <div class="col-12 col-md-4">
                  <FormField :label="$t('asset.department')">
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

                <div class="col-12 col-md-4">
                  <FormField :label="$t('asset.asset_type')">
                    <Dropdown
                      v-model="formValue.asset_type_id"
                      :options="assetTypeOptions"
                      option-label="name"
                      option-value="code"
                      :placeholder="`${$t('general.choose')} ${$t('asset.asset_type')}`"
                      :filter="true"
                      reset-filter-on-hide
                      style="height:40px"
                      show-clear
                    />
                  </FormField>
                </div>

                <div class="col-12 col-md-4">
                  <FormField :label="$t('asset.category')">
                    <Dropdown
                      v-model="formValue.category_id"
                      :options="categoryOptionWrap"
                      option-label="name"
                      option-value="code"
                      :placeholder="`${$t('general.choose')} ${$t('asset.category')}`"
                      :filter="true"
                      reset-filter-on-hide
                      style="height:40px"
                      show-clear
                    />
                  </FormField>
                </div>
                
                <div class="col-12 col-md-4">
                  <FormField :label="$t('asset.brand')">
                    <Dropdown
                      v-model="formValue.brand_id"
                      :options="brandOption"
                      option-label="name"
                      option-value="code"
                      :placeholder="`${$t('general.choose')} ${$t('asset.brand')}`"
                      :filter="true"
                      reset-filter-on-hide
                      style="height:40px"
                      show-clear
                    />
                  </FormField>
                </div>

                <div class="col-12 col-md-4">
                  <FormField :label="$t('asset.model')">
                    <Dropdown
                      v-model="formValue.model_id"
                      :options="modelOptionWrap"
                      option-label="name"
                      option-value="code"
                      :placeholder="`${$t('general.choose')} ${$t('asset.model')}`"
                      :filter="true"
                      reset-filter-on-hide
                      style="height:40px"
                      show-clear
                    />
                  </FormField>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </FormSearch>
      <div class="row">
        <div class="col">
          <Card>
            <template #content>
              <MyDataTable
                ref="dataTableRef"
                :search-function="onSearch"
                @on:add="onAdd"
                 @on:export="onDownloadReport"
                hidden-view-button
                hidden-edit-button
                hidden-delete-button 
                :hidden-export-button="false"  
                :initial-pagination="paginationd"
              > 
                <Column :header="$t('general.action')" class="text-center" style="width: 172px">
                  <template #body="{ data }">
                    <div v-if="data.status !== 'sale'" class="d-inline-flex gap-2 justify-content-center align-items-center" style="width: 156px">
                      <Button size="small" icon="pi pi-pencil" outlined severity="success" @click="onEdit(data)" />
                      <Button size="small" icon="pi pi-trash" outlined severity="danger" @click="onDelete(data)" />
                    </div>
                  </template>
                </Column>
                <Column :header="$t('asset.code')" field="code"></Column>
                <Column :header="$t('asset.item_no')" field="item_no"></Column>
                <Column :header="$t('asset.department')" field="department_name"></Column>
                <Column :header="$t('asset.asset_type')" field="asset_type_name_en"></Column>
                <Column :header="$t('asset.category')" field="category_name_en"></Column> 
                <Column :header="$t('asset.brand')" field="brand_name_en"></Column>
                <Column :header="$t('asset.model')" field="model_name"></Column>
              </MyDataTable>
            </template>
          </Card>
        </div>
      </div>
  
      <!-- <div class="row">
        <div class="col d-flex justify-content-end gap-3">
          <Button severity="secondary" outlined label="Back" @click.prevent="onClickBack" />
        </div>
      </div> -->
    </NHealthPage>
  </template>
  
  <script setup lang="ts">
  import FormField from "@/components/content/FormField.vue";
  import MyDataTable from "@/components/content/MyDataTable.vue";
  import NHealthPage from "@/components/layout/NHealthPage.vue";
  import FormSearch from "@/components/content/FormSearch.vue";
  import { useAssetService } from "@/services/asset.service";
  import { useAssetDraftService } from "@/services/asset-draft.service";
  import { GetAssetDraftListReq, GetAssetDraftListRes } from "@/services/model/asset-draft.model";
  import { useNotification } from "@/stores/notification.store";
  import { toastMsg } from "@/utils";
  import { decode, encode } from "js-base64";
  import { ref, computed } from "vue";
  import { useRoute, useRouter } from "vue-router";  
  import { useDepartmentService } from "@/services/department.service";
  import { Option, PagingNew } from "@/services/model/common.model";
  import { useBrandService } from "@/services/brands.service";
  import { useModelService } from "@/services/model.service";
  import { useStateDataTable } from "@/stores/datatable.store";
  
  const route = useRoute();
  const router = useRouter();
  const toast = toastMsg();
  const notification = useNotification();
  const assetService = useAssetService();
  const assetDraftService = useAssetDraftService();
  const departmentService = useDepartmentService(); 
  const brandService = useBrandService();
  const modelService = useModelService();
  const stateDt = useStateDataTable("asset-draft");
  
  const dataTableRef = ref<typeof MyDataTable | null>(null); 
  const qty = ref<Number>(0);
  const formValue = ref<GetAssetDraftListReq>({});
  const businessUnitOption = ref<Option[]>([]);
  const buildingOption = ref<Option[]>([]);
  const departmentOption = ref<Option[]>([]);
  
  const assetTypeOptions = ref<Option[]>([]);
  const categoryOptions = ref<Option[]>([]);
  const brandOption = ref<Option[]>([]);
  const modelOption = ref<Option[]>([]);
  const paginationd = ref({
    page_size: Number(localStorage.getItem("page_size")) || 10,
    page_index: Number(localStorage.getItem("page_index")) || 0,
    total_records: 0,
  });
  const categoryOptionWrap = computed<Option[]>(() => {
    if (formValue.value.asset_type_id != undefined) {
      return categoryOptions.value.filter((option) => option.key === formValue.value.asset_type_id);
    } else {
      return categoryOptions.value;
    }
  });
  const modelOptionWrap = computed<Option[]>(() => {
    if (formValue.value.brand_id != undefined) {
      return modelOption.value.filter((option) => option.key === formValue.value.brand_id);
    } else {
      return modelOption.value;
    }
  });
  
  async function onLoad() {
    try {
      // const detail = route.params.detail as string;
      // routeParam.value = JSON.parse(decode(detail));
      if (stateDt.criteria?.value) {
        formValue.value = stateDt.criteria.value;
      }
  
      const [departmentOptionRes, assetTypeRes, categoryRes, brandOptionRes, modelOptionRes] =
        await Promise.all([
          departmentService.getOption(), 
          assetService.getAssetTypeOption(),
          assetService.getAssetCategoryOption(),
          brandService.getBrandOption(),
          modelService.getModelOption(),
        ]);
      departmentOption.value = departmentOptionRes.data.data; 
      assetTypeOptions.value = assetTypeRes.data.data;
      categoryOptions.value = categoryRes.data.data;
      brandOption.value = brandOptionRes.data.data;
      modelOption.value = modelOptionRes.data.data;
    } catch (err) {
      notification.error({ error: err });
    }
  }
  
  async function onSearch(criteria: any) {
    // console.log(formValue.value.item_no, "item_no");
    // console.log(formValue.value.code, "code");
    let criteriaReq: GetAssetDraftListReq = {
      ...criteria,
      item_no: formValue.value.item_no,
      code: formValue.value.code,
      department_id: formValue.value.department_id,
      asset_type_id: formValue.value.asset_type_id,
      category_id: formValue.value.category_id,
      brand_id: formValue.value.brand_id,
      model_id: formValue.value.model_id,
    };
  
    let response = await assetDraftService.getList(criteriaReq);
    stateDt!.updateLastSearch(criteria, formValue.value);
    // console.log( response.data );
    return response.data;
  }
  
  async function onClickClear() {
    formValue.value.item_no = "";
    formValue.value.code = ""; 
    formValue.value.asset_type_id = undefined;
    formValue.value.category_id = undefined;
    formValue.value.brand_id = undefined;
    formValue.value.model_id = undefined; 
    formValue.value.department_id = undefined; 
  
    dataTableRef.value?.search({ page_index: 0 });
  }
  
  function onAdd() {
    void router.push({
      name: "lessor-asset-draft-form",
      params: {
        mode: "create", 
      },
    });
  }
  
  function onEdit(row: GetAssetDraftListRes) {
    void router.push({
      name: "lessor-asset-draft-form",
      params: {
        mode: "update",
        id: row.uuid,
      },
    });
  }
  
  async function onDelete(row: GetAssetDraftListRes) {
    try {
      const result = await notification.deleteConfirm();
      if (result.isConfirmed) {
        await assetDraftService.deleteById(row.uuid!);
        await dataTableRef.value?.search();
        toast.success("Delete complete");
      }
    } catch (err) {
      notification.error({ error: err });
    }
  }
  async function onDownloadReport() {
    void assetDraftService.downloadReport(stateDt.criteria?.value as any | null);
  }
  </script>
  