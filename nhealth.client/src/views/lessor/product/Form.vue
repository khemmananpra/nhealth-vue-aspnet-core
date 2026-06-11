<template>
  <NHealthPage :title="`${capitalize(mode)} ${$t('product')}`" :on-load="onLoad">
    <div class="row nhealth-product-manage">
      <div class="col">
        <Accordion multiple :active-index="activeIndexTabs">
          <!-- main -->
          <AccordionTab :header="$t('product.main')">
            <div class="row">
              <div class="col">
                <FormField :label="$t('product.image')">
                  <MyFileUpload
                    ref="mainFileUploadRef"
                    :initial-files="mainFileUpload"
                    file-type="image"
                    :view-only="isView"
                    :upload-function="uploadImage"
                    :download-function="productService.downloadProductImage"
                  />
                </FormField>
              </div>
            </div>
            <div class="row pt-2">
              <div class="col-12 col-md-6">
                <FormField :label="$t('product_label_name')" path="product_name" :vee-validate="v$">
                  <InputText
                    v-model.trim="formValue.product_name"
                    :placeholder="`${$t('general.input')} ${$t('product_label_name')}`"
                    :disabled="isView"
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('product_label_code')" path="product_code" :vee-validate="v$">
                  <InputText
                    v-model.trim="formValue.product_code"
                    :placeholder="`${$t('general.input')} ${$t('product_label_code')}`"
                    :disabled="isView"
                  />
                </FormField>
              </div>
            </div>
            <div class="row">
              <div class="col-12 col-md-6">
                <FormField :label="$t('product_asset_type')" path="product_asset_type" :vee-validate="v$">
                  <Dropdown
                    v-model="formValue.product_asset_type"
                    :options="productAssetTypeOption"
                    option-value="code"
                    option-label="name"
                    :placeholder="`${$t('general.choose')} ${$t('product_label_code')}`"
                    :disabled="isView"
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('product.sale_type')" path="sales_type" :vee-validate="v$">
                  <Dropdown
                    v-model="formValue.sales_type"
                    :options="salesTypeOption"
                    optionValue="code"
                    optionLabel="name"
                    :placeholder="`${$t('general.choose')} ${$t('product.sale_type')}`"
                    :disabled="isView"
                  />
                </FormField>
              </div>
            </div>
            <div class="row">
              <div class="col-12 col-md-6">
                <FormField :label="$t('product.unit')" path="unit" :vee-validate="v$ProductSku">
                  <InputText
                    v-model.trim="formProductSkuValue.unit"
                    :placeholder="`${$t('general.input')} ${$t('product.unit')}`"
                    :disabled="isView"
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('product.network.group')" path="network_group_uuid">
                  <Dropdown
                    v-model="formValue.network_group_uuid"
                    :options="networkGroupOption"
                    optionValue="code"
                    optionLabel="name"
                    :placeholder="`${$t('general.choose')} ${$t('product.network.group')}`"
                    :disabled="isView"
                    :show-clear="true"
                  />
                </FormField>
              </div>
            </div>
            <div class="row">
              <div class="col-12 col-md-6">
                <FormField :label="$t('general.detail')" path="product_detail" :vee-validate="v$">
                  <Textarea v-model.trim="formValue.product_detail" rows="3" :disabled="isView" maxlength="10000" />
                </FormField>
                <span>
                  <div
                    style="text-align: right"
                    v-text="formValue.product_detail?.length == undefined || null ? 0 + '/ 10000' : +formValue.product_detail?.length + '/ 10000'"
                  ></div>
                </span>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('product.recomment.detail')" path="product_detail_recommend" :vee-validate="v$">
                  <Textarea v-model.trim="formValue.product_detail_recommend" maxlength="10000" rows="3" :disabled="isView" />
                </FormField>
                <span>
                  <div
                    style="text-align: right"
                    v-text="
                      formValue.product_detail_recommend?.length == undefined || null
                        ? 0 + '/ 10000'
                        : formValue.product_detail_recommend?.length + '/ 10000'
                    "
                  ></div>
                </span>
              </div>
            </div>
          </AccordionTab>

          <!-- brand/model -->
          <AccordionTab :header="$t('product.brand.model')">
            <div class="row">
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.brand')" path="brand_id" :vee-validate="v$">
                  <Dropdown
                    v-model="formValue.brand_id"
                    optionLabel="name"
                    optionValue="code"
                    :placeholder="`${$t('general.choose')} ${$t('asset.brand')}`"
                    :options="brandOption"
                    :disabled="isView"
                    :filter="true"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.model')" path="model_id" :vee-validate="v$">
                  <Dropdown
                    v-model="formValue.model_id"
                    optionLabel="name"
                    optionValue="code"
                    :options="modelOptionWrap"
                    :disabled="!formValue.brand_id || isView"
                    :placeholder="`${$t('general.choose')} ${$t('asset.model')}`"
                    :filter="true"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
            </div>
            <div class="row">
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.asset_type')" path="product_type" :vee-validate="v$">
                  <Dropdown
                    v-model="formValue.product_type"
                    optionLabel="name"
                    optionValue="code"
                    :placeholder="`${$t('general.choose')} ${$t('asset.asset_type')}`"
                    :options="assetTypeOption"
                    :disabled="isView"
                    :filter="true"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.category')" path="product_category" :vee-validate="v$">
                  <Dropdown
                    v-model="formValue.product_category"
                    optionLabel="name"
                    optionValue="code"
                    :options="assetCategoryOptionWrap"
                    :disabled="!formValue.product_type || isView"
                    :placeholder="`${$t('general.choose')} ${$t('asset.category')}`"
                    :filter="true"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
            </div>
          </AccordionTab>

          <!-- options -->
          <AccordionTab :header="$t('product.option')">
            <!-- option 1 -->
            <div class="row">
              <div class="col-12 col-md-8 d-flex flex-column gap-3">
                <div class="position-relative d-inline-flex text-nowrap gap-3">
                  <div class="position-absolute required" style="top: 9px; left: 22px">
                    {{ $t("product.option") }} {{ $t("product.option_name") }} 1
                  </div>

                  <FormField label-type="none" path="option1" :vee-validate="v$ProductSku" force-show-error style="margin-left: 140px">
                    <InputText
                      v-model.trim="formProductSkuValue.option1"
                      :placeholder="`${$t('product.option_name')}`"
                      :disabled="isView || disabledOptionName1"
                      @update:model-value="onChangeOptionName1"
                      required
                    />
                  </FormField>
                </div>

                <template v-for="(option1, index) in formOption1Value" :key="index">
                  <div class="position-relative d-flex flex-nowrap align-items-center gap-3">
                    <div class="position-absolute required" style="top: 9px; left: 22px">
                      {{ $t("product.option") }} {{ $t("product.option_value") }} {{ index + 1 }}
                    </div>

                    <FormField label-type="none" style="margin-left: 140px">
                      <InputText v-model.trim="option1.option_value1" :disabled="isView || option1.no_remove" />
                    </FormField>

                    <Button
                      v-if="!isView"
                      size="small"
                      icon="pi pi-trash"
                      outlined
                      severity="danger"
                      :disabled="option1.no_remove || formOption1Value.length === 1"
                      @click="onClickRemoveOption1(index)"
                    />
                  </div>
                </template>

                <div class="d-inline-flex justify-content-end">
                  <Button v-if="!isView" label="Add" @click.prevent="onClickAddOption1" />
                </div>
              </div>
            </div>

            <divider />

            <!-- option 2 -->
            <div class="row pt-2">
              <div class="col-12 col-md-8 d-flex flex-column gap-3">
                <div class="position-relative d-inline-flex align-items-center text-nowrap gap-3">
                  <div class="position-absolute" :class="[{ required: formOption2Value?.length > 0 }]" style="top: 9px; left: 22px">
                    {{ $t("product.option") }} {{ $t("product.option_name") }} 2
                  </div>

                  <FormField label-type="none" path="option2" :vee-validate="v$ProductSku" force-show-error style="margin-left: 140px">
                    <InputText
                      v-model.trim="formProductSkuValue.option2"
                      placeholder="Name"
                      :disabled="isView || disabledOptionName2"
                      @update:model-value="onChangeOptionName2"
                    />
                  </FormField>
                </div>

                <template v-for="(option2, index) in formOption2Value" :key="index">
                  <div class="position-relative d-flex flex-nowrap align-items-center gap-3">
                    <div class="position-absolute required" style="top: 9px; left: 22px">
                      {{ $t("product.option") }} {{ $t("product.option_value") }} {{ index + 1 }}
                    </div>

                    <FormField label-type="none" style="margin-left: 140px">
                      <InputText v-model.trim="option2.option_value2" :disabled="isView || option2.no_remove" />
                    </FormField>

                    <Button
                      v-if="!isView"
                      size="small"
                      icon="pi pi-trash"
                      outlined
                      severity="danger"
                      :disabled="option2.no_remove"
                      @click="onClickRemoveOption2(index)"
                    />
                  </div>
                </template>

                <div class="d-inline-flex justify-content-end">
                  <Button v-if="!isView" label="Add" @click.prevent="onClickAddOption2" />
                </div>
              </div>
            </div>

            <divider />

            <div class="d-flex flex-column gap-2" v-if="messageOptionValidates.length > 0">
              <div v-for="(message, messageIndex) in messageOptionValidates" :key="messageIndex">
                <span class="p-error">- {{ message }}</span>
              </div>
            </div>
          </AccordionTab>

          <!-- sale info -->
          <AccordionTab :header="$t('product.sale_info')">
            <div class="row d-flex flex-column">
              <div class="col p-error">
                {{ $t("product.sale.info_detail") }}
              </div>
              <div class="col p-error">
                {{ $t("product.sale.info.sku_detail") }}
              </div>
            </div>
            <div class="row">
              <div class="col">
                <DataTable :value="demoProductInfoValue.value">
                  <Column header="#" header-class="text-center" body-class="text-center" style="width: 50px">
                    <template #body="{ index }">{{ index + 1 }}</template>
                  </Column>
                  <Column :header="$t('product.sku.image')" field="sku_image" body-style="width: 100px" :key="saleInfoDtKey">
                    <template #body="{ data }">
                      <MyFileUpload
                        :initial-files="data.files"
                        file-type="image"
                        :max-file-limit="1"
                        :multiple="false"
                        use-in-cell
                        :view-only="isView"
                        :upload-function="onUploadImage"
                        :download-function="productService.downloadProductImage"
                        @on:file-update="(e) => updateImageToRow(data, e)"
                      >
                      </MyFileUpload>
                    </template>
                  </Column>
                  <Column :header="`${$t('product.option')} 1`" field="option1"></Column>
                  <Column :header="`${$t('product.option_value')} 1`" field="option_value1"></Column>
                  <Column :header="`${$t('product.option')} 2`" field="option2"></Column>
                  <Column :header="`${$t('product.option_value')} 2`" field="option_value2"></Column>
                  <Column
                    :header="`${$t('product.price.day')}`"
                    field="price"
                    body-style="min-width:150px; max-width: 150px"
                    v-if="formValue.sales_type !== 'sale' && formValue.sales_type !== 'service'"
                  >
                    <template #body="{ data, index, field }">
                      <InputNumber
                        v-model="data.price_day"
                        size="small"
                        :disabled="isView"
                        :class="{ 'p-invalid': isProductInfoFieldError(data, index, field) && !(!!data.price || !!data.price_day) }"
                        mode="decimal"
                        :min-fraction-digits="2"
                      />
                    </template>
                  </Column>
                  <Column
                    :header="
                      formValue.sales_type === 'sale' || formValue.sales_type === 'service' ? `${$t('asset.price')} ` : `${$t('product.price.month')}`
                    "
                    field="price"
                    body-style="min-width:150px; max-width: 150px"
                  >
                    <template #body="{ data, index, field }">
                      <InputNumber
                        v-model="data.price"
                        size="small"
                        :disabled="isView"
                        :class="{ 'p-invalid': isProductInfoFieldError(data, index, field) && !(!!data.price || !!data.price_day) }"
                        mode="decimal"
                        :min-fraction-digits="2"
                      />
                    </template>
                  </Column>
                  <Column :header="$t('product.stock')" field="stock_qty" body-style="min-width:120px; max-width: 120px">
                    <template #body="{ data, index, field }">
                      <InputNumber
                        v-model="data.stock_qty"
                        size="small"
                        :disabled="isView || isSelectProductAsset"
                        :class="{ 'p-invalid': isProductInfoFieldError(data, index, field) }"
                        :min="0"
                      />
                    </template>
                  </Column>
                  <Column header="SKU" field="sku_no" body-style="width: 180px">
                    <template #body="{ data, index, field }">
                      <InputText
                        v-model.trim="data.sku_no"
                        size="small"
                        :disabled="isView"
                        :class="{ 'p-invalid': isProductInfoFieldError(data, index, field) }"
                        @update:model-value="(v) => onChangeSkuNo(data, v)"
                      />
                    </template>
                  </Column>
                  <Column header="Barcode" field="barcode" body-style="width: 180px" v-if="formValue.product_asset_type !== 'asset_product'">
                    <template #body="{ data, index, field }">
                      <InputText
                        v-model.trim="data.barcode"
                        size="small"
                        :disabled="isView || isSelectProductAsset"
                        :class="{ 'p-invalid': isProductInfoFieldError(data, index, field) }"
                      />
                    </template>
                  </Column>
                  <Column v-if="isSelectProductAsset">
                    <template #body="{ data, index }">
                      <Button text outlined label="Browse" @click.prevent="onBrowseAsset(index, data)" />
                    </template>
                  </Column>
                </DataTable>
              </div>
            </div>

            <div class="row pt-3">
              <div class="col-12 col-md-6">
                <FormField :label="$t('product.height')" path="pack_height" :vee-validate="v$ProductSku">
                  <InputNumber
                    v-model="formProductSkuValue.pack_height"
                    :max="99999999999999999999"
                    :min="0"
                    suffix=" mm"
                    :placeholder="`${$t('general.input')} ${$t('product.height')}`"
                    :disabled="isView"
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('product.width')" path="pack_width" :vee-validate="v$ProductSku">
                  <InputNumber
                    v-model="formProductSkuValue.pack_width"
                    suffix=" mm"
                    :max="99999999999999999999"
                    :min="0"
                    :placeholder="`${$t('general.input')} ${$t('product.width')}`"
                    :disabled="isView"
                  />
                </FormField>
              </div>
            </div>
            <div class="row">
              <div class="col-12 col-md-6">
                <FormField :label="$t('product.length.detail')" path="pack_length" :vee-validate="v$ProductSku">
                  <InputNumber
                    v-model="formProductSkuValue.pack_length"
                    :max="99999999999999999999"
                    :min="0"
                    suffix=" mm"
                    :placeholder="`${$t('general.input')} ${$t('product.length.detail')}`"
                    :disabled="isView"
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('product.weight')" path="weight" :vee-validate="v$ProductSku">
                  <InputNumber
                    v-model="formProductSkuValue.weight"
                    :max="99999999999999999999"
                    :min="0"
                    suffix=" g"
                    :placeholder="`${$t('general.input')} ${$t('product.weight')}`"
                    :disabled="isView"
                  />
                </FormField>
              </div>
            </div>
          </AccordionTab>
        </Accordion>
      </div>
    </div>

    <div class="row pt-4">
      <div class="col d-flex justify-content-end gap-3">
        <Button :label="$t('general.save')" @click.prevent="onClickSave" v-if="!isView" />
        <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="onClickBack" />
      </div>
    </div>
  </NHealthPage>

  <Dialog v-model:visible="assetModalVisible" header="Choose Asset" modal :draggable="false" :closable="false">
    <template #default>
      <div class="container-xl" style="width: 550px">
        <div class="row">
          <div class="col">
            <MyDataTable
              ref="assetProductDataTableRef"
              :search-function="searchProductAsset"
              data-key="asset_item_uuid"
              hidden-add-button
              hidden-delete-button
              hidden-edit-button
              hidden-view-button
              show-checkbox
              selection-mode="multiple"
              :initial-row-selected="demoProductInfoValue.value[browseSaleInfoIndex!].asset_items"
            >
              <Column header="Serial No" field="serial_no"></Column>
              <Column header="Item Code" field="item_code"></Column>
              <Column header="Item No" field="item_no"></Column>
              <Column header="Status" field="status">
                <template #body="{ data }">
                  <span style="text-transform: capitalize">
                    {{ data.status }}
                  </span>
                </template>
              </Column>
            </MyDataTable>
          </div>
        </div>
      </div>
      <div class="row mt-3">
        <div class="col d-inline-flex justify-content-end gap-3">
          <Button severity="success" label="Submit" @click.prevent="onSelectProductAsset" />
          <Button label="Cancel" @click.prevent="onCancelSelectProductAsset" />
        </div>
      </div>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import { FileItem } from "@/components/content/interface";
import MyDataTable from "@/components/content/MyDataTable.vue";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useAssetService } from "@/services/asset.service";
import { useBrandService } from "@/services/brands.service";
import { useContractService } from "@/services/contract.service";
import { useDataOptionService } from "@/services/data-options.service";
import { useModelService } from "@/services/model.service";
import { FileUploadImageResItem, Option, ServerResponse } from "@/services/model/common.model";
import { Product, ProductSku, ProductImage } from "@/services/model/product.model";
import { useProductService } from "@/services/product.service";
import { useNotification } from "@/stores/notification.store";
import utils, { random, toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { helpers, required, requiredIf } from "@vuelidate/validators";
import { watchDebounced } from "@vueuse/core";
import { AxiosError, AxiosResponse } from "axios";
import { capitalize, computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const notification = useNotification();
const assetService = useAssetService();
const brandService = useBrandService();
const modelService = useModelService();
const productService = useProductService();
const dataOptionService = useDataOptionService();
const contractService = useContractService();
const toast = toastMsg();

const salesTypeOption = ref<Option[]>([]);
const assetCategoryOption = ref<Option[]>([]);
const assetTypeOption = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const productAssetTypeOption = ref<Option[]>([]);
const networkGroupOption = ref<Option[]>([]);

const mode = ref(route.params.mode as string);
const isView = ref(mode.value === "view");

const activeIndexTabs = ref([0, 1, 2, 3]);
const formValue = ref<Product>({});
const productImage = ref<ProductImage>({});
const formRules = computed<ValidationArgs<Product>>(() => ({
  product_name: { required },
  product_code: { required },
  product_detail: { required },
  // product_asset_type: { required },
  brand_id: { required },
  model_id: { required },
  product_category: { required },
  product_type: { required },
}));
const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

type ProductSkuWithImage = {
  files?: FileItem[];
} & ProductOption;

type ProductOption = {
  no_remove?: boolean;
} & ProductSku;

const formProductSkuValue = ref<ProductSku>({});
const formOption1Value = ref<ProductOption[]>([]);
const formOption2Value = ref<ProductOption[]>([]);
const demoProductInfoValue = ref<{ value: ProductSkuWithImage[] }>({ value: [] });
const demoProductInfoValueOriginal = ref<ProductSkuWithImage[]>([]);
const isSelectProductAsset = computed(() => formValue.value.product_asset_type === "asset_product");

const isNonAssetPrice = computed(() => {
  if (formValue.value.sales_type == "rent") {
    return !demoProductInfoValue.value.value.find((d) => {
      return !(d?.price != undefined || d?.price_day != undefined);
    });
  } else return false;
});

const isNonAssetPriceDay = computed(() => {
  if (formValue.value.sales_type == "rent") {
    return !demoProductInfoValue.value.value.find((d) => {
      return !(d?.price != undefined || d?.price_day != undefined);
    });
  } else return true;
});

const isZero = (value) => value !== 0 || formValue.value.sales_type === "rent";

const formProductSkuRules = computed<ValidationArgs<ProductSku>>(() => ({
  // pack_height: { required },
  // weight: { required },
  // pack_width: { required },
  unit: { required },
  // pack_length: { required },
  option1: { required },
}));
const v$ProductSku = useVuelidate(formProductSkuRules, formProductSkuValue, { $autoDirty: true, $lazy: true });

const demoProductInfoRules = computed(() => ({
  value: {
    $each: helpers.forEach({
      price: {
        required: requiredIf(() => !isNonAssetPrice.value),
        isZero,
      },
      price_day: {
        required: requiredIf(() => !isNonAssetPriceDay.value),
      },
      barcode: {
        requiredIfNonAsset: requiredIf(() => !isSelectProductAsset.value),
      },
      sku_no: { required },
      stock_qty: { required },
    }),
  },
}));
const v$demoProductInfo = useVuelidate(demoProductInfoRules, demoProductInfoValue, { $autoDirty: true, $lazy: false });

const mainFileUploadRef = ref<typeof MyFileUpload | null>(null);
const mainFileUpload = ref<FileItem[]>([]);

async function onLoad() {
  try {
    await verifyContract();

    if (mode.value !== "create") {
      const response = await productService.getById(route.params.id as string);
      formValue.value = response.data.data;
    }

    const [
      salesTypeOptionRes,
      assetCategoryOptionRes,
      assetTypeOptionRes,
      brandOptionRes,
      modelOptionRes,
      productAssetTypeOptionRes,
      networkGroupOptionRes,
    ] = await Promise.all([
      dataOptionService.getSaleType(),
      assetService.getAssetCategoryOption(),
      assetService.getAssetTypeOption(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
      dataOptionService.getProductAssetType(),
      dataOptionService.getNetworkGroup(),
    ]);

    salesTypeOption.value = salesTypeOptionRes.data.data;
    assetCategoryOption.value = assetCategoryOptionRes.data.data;
    assetTypeOption.value = assetTypeOptionRes.data.data;
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
    productAssetTypeOption.value = productAssetTypeOptionRes.data.data;
    networkGroupOption.value = networkGroupOptionRes.data.data;

    if (mode.value === "create") {
      if (productAssetTypeOption.value.length > 0) {
        formValue.value.product_asset_type = String(productAssetTypeOption.value[0].code);
      }
      if (salesTypeOption.value.length > 0) {
        formValue.value.sales_type = String(salesTypeOption.value[0].code);
      }

      // required option value 1 item
      onClickAddOption1();
      formProductSkuValue.value.option1 = "None";
      formOption1Value.value[0].option_value1 = "None";
    } else {
      // create main file upload

      if (formValue.value.product_images && formValue.value.product_images.length > 0) {
        for (productImage.value of formValue.value.product_images) {
          mainFileUpload.value.push({
            result: {
              status: "default",
              file_result: [
                {
                  uuid: productImage.value.file_uuid,
                  result: true,
                  file_name: productImage.value.file_name,
                },
              ],
            },
          });
        }
      }

      if (formValue.value.sku_details && formValue.value.sku_details.length > 0) {
        const sku = formValue.value.sku_details[formValue.value.sku_details.length - 1];
        formProductSkuValue.value = {
          pack_height: sku.pack_height,
          weight: sku.weight,
          pack_width: sku.pack_width,
          unit: sku.unit,
          pack_length: sku.pack_length,
          option1: sku.option1,
          option2: sku.option2,
        };

        for (let skuDetail of formValue.value.sku_details) {
          if (skuDetail.option_value1 && skuDetail.option_value1.length > 0) {
            const option1Exists = formOption1Value.value.findIndex((o) => o.option_value1 === skuDetail.option_value1) > -1;
            if (!option1Exists) {
              formOption1Value.value.push({
                no_remove: true,
                option_value1: skuDetail.option_value1,
              });
            }
          }

          if (skuDetail.option_value2 && skuDetail.option_value2.length > 0) {
            const option2Exists = formOption2Value.value.findIndex((o) => o.option_value2 === skuDetail.option_value2) > -1;
            if (!option2Exists) {
              formOption2Value.value.push({
                no_remove: true,
                option_value2: skuDetail.option_value2,
              });
            }
          }

          // push data to demo
          const sku: ProductSkuWithImage = { ...skuDetail, files: [] };
          if (sku.file_uuid && !utils.isZeroUUID(sku.file_uuid)) {
            sku.files!.push({
              result: {
                status: "default",
                file_result: [{ uuid: skuDetail.file_uuid }],
              },
            });
          }

          const has_option_value1 = typeof sku.option_value1 === "string" && sku.option_value1.length > 0;
          const has_option_value2 = typeof sku.option_value2 === "string" && sku.option_value2.length > 0;

          if (!has_option_value1) {
            sku.option_value1 = "";
          }
          if (!has_option_value2) {
            sku.option_value2 = "";
          }

          if (isSelectProductAsset.value) {
            sku.stock_qty = sku.asset_items?.length;
          }

          demoProductInfoValue.value.value.push(sku);
        }

        // clone for keep original value
        demoProductInfoValueOriginal.value = demoProductInfoValue.value.value.slice();
      }
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

function updateCount() {}
async function verifyContract() {
  try {
    await contractService.getContractHospital();
  } catch (err) {
    if (err instanceof AxiosError) {
      const response = err.response as AxiosResponse<ServerResponse<any>>;
      if (response.data.code === 510) {
        notification.warn(response.data.message as string);
        isView.value = true;
      }
    }
  }
}

// option wrapper

const modelOptionWrap = computed<Option[]>(() => {
  const filters = modelOption.value.filter((option) => option.key === formValue.value.brand_id);
  if (filters.length == 1) {
    formValue.value.model_id = parseInt( String(filters[0].code!) );
  }
  return filters;
});

const assetCategoryOptionWrap = computed<Option[]>(() => {
  const filters = assetCategoryOption.value.filter((option) => option.key === formValue.value.product_type);
  if (filters.length == 1) {
    formValue.value.product_category = parseInt( String(filters[0].code!) );
  }
  return filters;
});

// main

function uploadImage(file: File) {
  return productService.uploadProductImage(file).then((res) => res.data.data);
}

// option

const messageOptionValidates = ref<string[]>([]);
const disabledOptionName1 = computed(() => formOption1Value.value.findIndex((i) => i.no_remove) !== -1);
const disabledOptionName2 = computed(() => formOption2Value.value.findIndex((i) => i.no_remove) !== -1);

function onChangeOptionName1(value: string | undefined) {
  demoProductInfoValue.value.value.forEach((item) => (item.option1 = value));
  validateOptionValueAll();
}

function onChangeOptionName2(value: string | undefined) {
  demoProductInfoValue.value.value.forEach((item) => (item.option2 = value));
  validateOptionValueAll();
}

function validateOptionName(valueLen: number, field: string, optionName: string) {
  let messages: string[] = [];

  const isEmpty = typeof formProductSkuValue.value[field] !== "string" || formProductSkuValue.value[field].length === 0;
  if (isEmpty && valueLen > 0) {
    messages.push(`${optionName} cannot empty or blank when have option value`);
  }
  if (!isEmpty && valueLen === 0) {
    messages.push(`${optionName} should empty when no option value`);
  }

  return messages;
}

function validateOptionValue(options: ProductOption[], field: string, optionName: string) {
  let messages: string[] = [];

  function validateUnique(items: string[]): boolean {
    return items.length === utils.unique(items).length;
  }

  if (options.length > 0) {
    const hasEmpty = options.some((item) => item[field] == undefined || item[field].trim().length === 0);
    if (hasEmpty) {
      messages.push(`${optionName} each value cannot empty or blank`);
    }

    const items = options.map((o) => o[field]);
    if (!validateUnique(items)) {
      messages.push(`${optionName} each value must unique`);
    }
  }

  return messages;
}

function validateOptionValueAll() {
  messageOptionValidates.value = [
    ...validateOptionName(formOption1Value.value.length, "option1", "Option Name 1"),
    ...validateOptionName(formOption2Value.value.length, "option2", "Option Name 2"),
    ...validateOptionValue(formOption1Value.value, "option_value1", "Option 1"),
    ...validateOptionValue(formOption2Value.value, "option_value2", "Option 2"),
  ];

  if (messageOptionValidates.value.length == 0) {
    generateDemoProductSku();
  } else {
    demoProductInfoValue.value.value = [];
  }

  saleInfoDtKey.value = random();
}

const formOption1ValueClone = computed(() => JSON.stringify(formOption1Value.value));
const formOption2ValueClone = computed(() => JSON.stringify(formOption2Value.value));

watchDebounced(formOption1ValueClone, validateOptionValueAll, { debounce: 100, deep: true });
watchDebounced(formOption2ValueClone, validateOptionValueAll, { debounce: 100, deep: true });

function onClickAddOption1() {
  formOption1Value.value.push({ no_remove: false });
}

function onClickRemoveOption1(index: number) {
  formOption1Value.value.splice(index, 1);
}

function onClickAddOption2() {
  formOption2Value.value.push({ no_remove: false });
}

function onClickRemoveOption2(index: number) {
  formOption2Value.value.splice(index, 1);
}

function generateDemoProductSku() {
  const demoInfos: ProductSkuWithImage[] = [];

  // replace exists demo
  for (const option1 of formOption1Value.value) {
    if (formOption2Value.value.length === 0) {
      demoInfos.push({
        option1: formProductSkuValue.value.option1,
        option2: formProductSkuValue.value.option2,
        option_value1: option1.option_value1,
        option_value2: "",
      });
    } else {
      for (const option2 of formOption2Value.value) {
        demoInfos.push({
          option1: formProductSkuValue.value.option1,
          option2: formProductSkuValue.value.option2,
          option_value1: option1.option_value1,
          option_value2: option2.option_value2,
        });
      }
    }
  }

  // sort demoProductInfoValue
  if (demoInfos.length > 0) {
    for (let i = 0; i < demoInfos.length; i++) {
      const matchIndex = demoProductInfoValueOriginal.value.findIndex(
        (v) => v.option_value1 === demoInfos[i].option_value1 && v.option_value2 === demoInfos[i].option_value2
      );
      if (matchIndex != -1) {
        demoInfos[i] = {
          ...demoProductInfoValueOriginal.value[matchIndex],
          option1: demoInfos[i].option1,
          option2: demoInfos[i].option2,
          option_value1: demoInfos[i].option_value1,
          option_value2: demoInfos[i].option_value2,
        };
      } else {
        demoInfos[i].price = undefined;
        demoInfos[i].stock_qty = undefined;
        demoInfos[i].sku_no = "";
        demoInfos[i].barcode = "";
      }
    }

    demoProductInfoValue.value.value = demoInfos;
  }
}

// sale info

const saleInfoDtKey = ref<string>(random());
const browseSaleInfoIndex = ref<number | null>(null);
const assetModalVisible = ref(false);
const assetProductDataTableRef = ref<typeof MyDataTable | null>(null);

function onUploadImage(file: File) {
  return productService.uploadProductImage(file).then((res) => res.data.data);
}

function updateImageToRow(data: ProductSkuWithImage, files: FileItem[]) {
  data.files = files;
}

function isProductInfoFieldError(data: ProductSkuWithImage, index: number, field: string) {
  return (
    v$demoProductInfo.value.value.$each.$response &&
    v$demoProductInfo.value.value.$each.$response.$errors &&
    v$demoProductInfo.value.value.$each.$response.$errors[index] &&
    v$demoProductInfo.value.value.$each.$response.$errors[index][field] &&
    v$demoProductInfo.value.value.$each.$response.$errors[index][field].length > 0
  );
}

function onChangeSkuNo(data: ProductSkuWithImage, value: string) {
  data.sku_no = value;

  if (isSelectProductAsset.value) {
    data.asset_items = [];
    data.stock_qty = undefined;
  }
}

async function onBrowseAsset(index: number, data: ProductSkuWithImage) {
  const mainValid = await v$.value.$validate();
  if (!mainValid) {
    toast.warning("Please fill the data on Main and Brand/Model Panel");
    return;
  }

  const skuValid = typeof data.sku_no === "string" && data.sku_no.length > 0;
  if (!skuValid) {
    toast.warning("Please fill SKU");
    return;
  }

  // validate sku no duplicate
  for (let i = 0; i < demoProductInfoValue.value.value.length; i++) {
    if (index !== i) {
      const dataIndex = demoProductInfoValue.value.value[i];
      if (dataIndex.sku_no != undefined && dataIndex.sku_no === data.sku_no) {
        toast.warning("Duplicate SKU, Please input new value");
        return;
      }
    }
  }

  data.asset_items = data.asset_items || [];
  browseSaleInfoIndex.value = index;
  assetModalVisible.value = true;
}

async function searchProductAsset(criteria: any) {
  return (
    await assetService.searchProductAsset({
      ...criteria,
      brand_id: formValue.value.brand_id,
      model_id: formValue.value.model_id,
      product_type: formValue.value.product_type,
      product_category: formValue.value.product_category,
      sku_no: demoProductInfoValue.value.value[browseSaleInfoIndex.value!].sku_no,
      sku_detail_uuid: demoProductInfoValue.value.value[browseSaleInfoIndex.value!].uuid,
    })
  ).data;
}

function onSelectProductAsset() {
  const ids = assetProductDataTableRef.value?.getSelectedRowId();
  if (ids.length > 0) {
    demoProductInfoValue.value.value[browseSaleInfoIndex.value!].stock_qty = ids.length;

    assetModalVisible.value = false;
  } else {
    toast.warning("Please select asset ");
  }
}

function onCancelSelectProductAsset() {
  assetModalVisible.value = false;
}

// save

async function onClickSave() {
  try {
    // validate form
    const mainValid = await v$.value.$validate();
    const productSkuValid = await v$ProductSku.value.$validate();
    const demoProductInfoValid = await v$demoProductInfo.value.$validate();

    messageOptionValidates.value = [
      ...validateOptionName(formOption1Value.value.length, "option1", "Option Name 1"),
      ...validateOptionName(formOption2Value.value.length, "option2", "Option Name 2"),
      ...validateOptionValue(formOption1Value.value, "option_value1", "Option 1"),
      ...validateOptionValue(formOption2Value.value, "option_value2", "Option 2"),
    ];

    // console.log(mainValid, "mainValid");
    // console.log(productSkuValid, "productSkuValid");
    // console.log(demoProductInfoValid, "demoProductInfoValid");
    // console.log(messageOptionValidates.value, "messageOptionValidates");

    if (!mainValid || !productSkuValid || !demoProductInfoValid || messageOptionValidates.value.length > 0) {
      toast.warning("Please fill the data remaining");
      return;
    }

    // validate field on sale info table
    // const hasEmptyValue = demoProductInfoValue.value.value.some((item) => !item.sku_no || !item.barcode || !item.stock_qty || !item.price);
    // if (hasEmptyValue) {
    //   toast.warning("Sku No ,Stock Qty, Price and Barcode is require");
    //   return;
    // }

    // final mapping object to send request
    let hasUploadError = false;
    const fileUUIDs: string[] = [];
    for (const mainFile of mainFileUploadRef.value?.getFiles()) {
      if (mainFile.result && mainFile.result.file_result && mainFile.result.file_result.length > 0) {
        const fileResult = mainFile.result.file_result[0] as FileUploadImageResItem;
        hasUploadError = hasUploadError || mainFile.result.status === "error";
        if (fileResult.uuid) {
          fileUUIDs.push(fileResult.uuid);
        }
      }
    }

    formValue.value.product_images = fileUUIDs.map((uuid) => ({ file_uuid: uuid }));
    formValue.value.sku_details = [];
    formValue.value.network_group_uuid = formValue.value.network_group_uuid;

    for (let skuDetail of demoProductInfoValue.value.value) {
      // get file_uuid from image upload
      skuDetail.file_uuid = undefined;
      if (skuDetail.files && skuDetail.files.length > 0) {
        const file = skuDetail.files[0];
        if (file.result && file.result.file_result && file.result.file_result.length > 0) {
          const fileResult = file.result.file_result[0];
          skuDetail.file_uuid = fileResult.uuid;
        }
      }

      // merge model
      const sku: ProductSku = {
        ...skuDetail,
        option1: formProductSkuValue.value.option1,
        option2: formProductSkuValue.value.option2,
        unit: formProductSkuValue.value.unit,
        pack_height: formProductSkuValue.value.pack_height,
        pack_width: formProductSkuValue.value.pack_width,
        pack_length: formProductSkuValue.value.pack_length,
        weight: formProductSkuValue.value.weight,
      };

      sku["files"] = undefined;
      formValue.value.sku_details.push(sku);
    }
    if (mode.value === "create") {
      await productService.create(formValue.value);
    } else {
      await productService.update(formValue.value);
    }

    toast.success("Save success");
    onClickBack();
  } catch (err) {
    notification.error({ error: err });
  }
}

function onClickBack() {
  void router.push({ name: "lessor-product-list" });
}
</script>

<style lang="scss">
.nhealth-product-manage .custom-file-upload.file-upload-incell .p-fileupload-content {
  padding: 0.1rem !important;
  min-height: 54.5px;
  display: flex;
  align-items: center;
  justify-content: center;
  & > div {
    justify-content: center;
    align-items: center;
  }
}
</style>
