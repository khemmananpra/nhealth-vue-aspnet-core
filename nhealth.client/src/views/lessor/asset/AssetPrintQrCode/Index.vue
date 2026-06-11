<template>
  <NHealthPage :title="$t('asset.qr_code')" :on-load="onLoad" :loading="loading">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 })" @on:clear="onClear">
          <div class="container-xl container-fluid">
            <div class="row">
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.asset_type')">
                  <Dropdown
                    v-model="criteriaValue.asset_type_id"
                    :options="assetTypeOptions"
                    option-label="name"
                    option-value="code"
                    :placeholder="`${$t('general.choose')} ${$t('asset.asset_type')}`"
                    style="height: 40px"
                    :filter="true"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.category')">
                  <Dropdown
                    v-model="criteriaValue.category_id"
                    :options="categoryOptionWrap"
                    option-label="name"
                    option-value="code"
                    :placeholder="`${$t('general.choose')} ${$t('asset.category')}`"
                    style="height: 40px"
                    :filter="true"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.brand')">
                  <Dropdown
                    v-model="criteriaValue.brand_id"
                    :options="brandOption"
                    option-label="name"
                    option-value="code"
                    :placeholder="`${$t('general.choose')} ${$t('asset.brand')}`"
                    style="height: 40px"
                    :filter="true"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.model')">
                  <Dropdown
                    v-model="criteriaValue.model_id"
                    :options="modelOptionWrap"
                    option-label="name"
                    option-value="code"
                    :placeholder="`${$t('general.choose')} ${$t('asset.model')}`"
                    style="height: 40px"
                    :filter="true"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.item_no')">
                  <InputText v-model="criteriaValue.item_no" :placeholder="`${$t('general.input')} ${$t('asset.item_no')}`" />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.code')">
                  <InputText v-model="criteriaValue.code" :placeholder="`${$t('general.input')} ${$t('asset.code')}`" />
                </FormField>
              </div>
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
              :search-function="onSearch"
              :initial-pagination="stateDt.pagination?.value"
              hidden-view-button
              hidden-delete-button
              hidden-edit-button
              hidden-add-button
              hidden-export-button
              selection-mode="multiple"
              show-checkbox
              column-check-box-frozen
            >
              <Column :header="$t('asset.item_no')" field="item_no"></Column>
              <Column :header="$t('asset.code')" field="code" sortable></Column>
              <Column :header="$t('asset.asset_type')" field="asset_type_name_en"></Column>
              <Column :header="$t('asset.category')" field="category_name_en"></Column>
              <Column :header="$t('asset.brand')" field="brand_name_en"></Column>
              <Column :header="$t('asset.model')" field="model_name"></Column>
              <Column :header="$t('general.master.created_date')" field="created_date">
                <template #body="{ data }">
                  <span v-format:datetime="data.created_date"></span>
                </template>
              </Column>
              <template #header-right>
                <div class="custom-group d-flex gap-2 flex-wrap justify-content-end justify-content-md-center flex-column flex-md-row">
                  <Button size="small" label="50x25mm" @click="onShowQRCodePdf(1)" outlined severity="secondary" />
                  <Button size="small" label="35x15mm" @click="onShowQRCodePdf(2)" outlined severity="secondary" />
                  <Button size="small" label="25x28mm" @click="onShowQRCodePdf(3)" outlined severity="secondary" />
                </div>
              </template>
            </MyDataTable>
          </template>
        </Card>
      </div>
    </div>
  </NHealthPage>
  <Dialog
    v-model:visible="pdfPreview.display"
    :modal="true"
    :draggable="false"
    id="nHealt-asset-pdf-preview"
    content-style="padding: .754rem; background-color: #4e4e4e;"
    position="top"
  >
    <template #header>
      <div>
        <span>QR Code</span>
      </div>
    </template>
    <template #default>
      <div id="ass-pdf" class="d-flex align-items-center justify-content-center gap-2 flex-wrap px-3 py-2">
        <vue-pdf-embed :source="pdfSource" :scale="2" :width="`100%`" :height="`100%`" class="pages" size="A4"></vue-pdf-embed>
      </div>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import FormSearch from "@/components/content/FormSearch.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useAssetService } from "@/services/asset.service";
import { GetAssetListReq, GetAssetItemsPrintQRCodeRes } from "@/services/model/asset.model";
import { Option } from "@/services/model/common.model";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import VuePdfEmbed from "vue-pdf-embed";
import { useDevice } from "@/stores/device.store";
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { toastMsg } from "@/utils";

const toast = toastMsg();
const device = useDevice();
const notification = useNotification();
const assetService = useAssetService();
const router = useRouter();
const brandService = useBrandService();
const modelService = useModelService();

const assetTypeOptions = ref<Option[]>([]);
const categoryOptions = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);

const pdfPreview = ref<any>({ display: false, data: null });
const pdfSource = ref<string>("");
const loading = ref<boolean>(false);

const categoryOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.asset_type_id != undefined) {
    return categoryOptions.value.filter((option) => option.key === criteriaValue.value.asset_type_id);
  } else {
    return categoryOptions.value;
  }
});

const modelOptionWrap = computed<Option[]>(() => {
  if (criteriaValue.value.brand_id != undefined) {
    return modelOption.value.filter((option) => option.key === criteriaValue.value.brand_id);
  } else {
    return modelOption.value;
  }
});

const dataTableRef = ref<typeof MyDataTable | null>(null);
const criteriaValue = ref<GetAssetListReq>({});
const stateDt = useStateDataTable("asset-print-qr-code");

const currData = ref<GetAssetItemsPrintQRCodeRes[]>([]);
async function onLoad() {
  try {
    const [assetTypeRes, categoryRes, brandOptionRes, modelOptionRes] = await Promise.all([
      assetService.getAssetTypeOption(),
      assetService.getAssetCategoryOption(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
    ]);

    assetTypeOptions.value = assetTypeRes.data.data;
    categoryOptions.value = categoryRes.data.data;
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
    if (stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria?.value;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onSearch(criteria: any) {
  const response = await assetService.searchAssetPrintQRCode({ ...criteria, ...criteriaValue.value });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);
  currData.value = response.data.data;
  return response.data;
}

async function onClear() {
  criteriaValue.value = {
    asset_type_id: undefined,
    category_id: undefined,
    code: "",
    item_no: "",
    brand_id: undefined,
    model_id: undefined,
    ecri_code: "",
    asset_status: undefined,
  };

  await dataTableRef.value?.search();
}

async function onDownloadReport() {
  void assetService.downloadReport(criteriaValue.value);
}

// function onShowPdfPreview() {
//   document.body.style.overflow = "hidden";
// }
// function onHidePdfPreview() {
//   pdfPreview.value.display = false;
//   document.body.style.overflow = "hidden";
// }

function onShowQRCodePdf(s: number) {
  let rowSelect = dataTableRef.value?.getSelectedRowId();
  let p = currData.value.filter((f) => rowSelect.includes(f.uuid)).map((m) => ({ item_no: m.item_no, code: m.code }));
  loading.value = true;
  assetService
    .downloadPdfQRCode({ data: p, style: s })
    .then((res) => {
      pdfSource.value = res;

      setTimeout(() => {
        loading.value = false;
      }, 400);

      // pdfPreview.value.display = true;
      window.open(pdfSource.value, "_blank");
    })
    .catch((err) => {
      //console.log(err);
      loading.value = false;
      toast.error("Please select item to print out.");
    });
}
</script>

<style lang="scss">
#ass-pdf {
  .vue-pdf-embed {
    padding: 1.234rem;
    border-radius: 0.334rem;
    border: 1px solid #4e4e4e;
    // background-color: #eee;
    // box-shadow: 2px 2px 2px 1px #d8d8d8;
    display: flex;
    flex-direction: column;
    row-gap: 0.534rem;
    align-items: center;
  }

  .vue-pdf-embed > div {
    box-shadow: 1px 1px 4px 0px #161616;
  }
}

.pages {
  background: #4e4e4e;
  display: block;
  margin: 0 auto;
  margin-bottom: 0.5cm;
  //   box-shadow: 2.3px 2.1px 5.1px 1.3px rgb(161 154 154 / 50%);
}
.pages[size="A4"] {
  width: 21cm;
  //   height: 29.7cm;
}

#nHealt-asset-pdf-preview .p-dialog-content {
  scrollbar-gutter: stable;
  &::-webkit-scrollbar {
    width: 0.614rem;
  }

  &::-webkit-scrollbar-track {
    background: #ffffff0c;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #fff;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: var(--gray-500);
  }
}
</style>
