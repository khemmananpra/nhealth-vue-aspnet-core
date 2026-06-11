<template>
  <div class="p-dataview-content">
    <!-- <div class="row row-cols-5">
      <template v-for="(item, index) of dataList" :key="index">
        <div class="col my-2">
          <div :to="{ name: 'product-detail', params: { uuid: item.uuid } }">
            <div class="product-box h-100">
              <div class="p-2 surface-border surface-card rounded-3 position-relative">
                <div class="d-flex justify-content-center gap-3 py-2" style="max-height: 148px; max-width: 158px">
                  <img class="w-100 mb-2 product-image" :src="item.product_image_src" :alt="item.product_name" />
                </div>
                <div class="product-title mb-2" :title="item.product_name">
                  <p class="text-uppercase text-dark">
                    {{ item.product_name }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div> -->
    <!-- <template v-if="dataList.length === 0">
      <no-results-found />
    </template> -->
  </div>
  <Panel :header="createdMode ? $t('general.add') : $t('general.edit')" class="p-0 mb-3" :toggleable="true" :collapsed="collapse">
    <form class="middle form" ref="AddEditForm">
      <div class="col-12">
        <div class="row">
          <div class="col-md-12 col-sm-12 col-xs-12">
            <div class="row">
              <div class="col-sm-3">
                <MyFileUpload
                  autoUpload
                  multiple
                  image
                  :showResult="false"
                  accept="image/*"
                  @setFiles="setImageObjectFiles"
                  @uploader="onUploadImage"
                  @onDownloadImage="DownloadImage"
                >
                </MyFileUpload>
              </div>
              <div class="col-sm-3" :label="'Product Image'">
                <template v-for="(item, index) of dataList" :key="index">
                  <div class="col my-2">
                    <div :to="{ name: 'product-detail', params: { uuid: item.uuid } }">
                      <div class="product-box h-100">
                        <Button icon="pi pi-times" @click="removeUploadFile" class="p-button-outlined p-button-danger p-button-rounded" />
                        <div class="p-2 surface-border surface-card rounded-3 position-relative">
                          <div class="d-flex justify-content-center gap-3 py-2" style="max-height: 148px; max-width: 158px">
                            <img class="w-100 mb-2 product-image" :src="item.product_image_src" :alt="item.product_name" />
                          </div>
                          <div class="product-title mb-2" :title="item.product_name">
                            <p class="text-uppercase text-dark">
                              {{ item.product_name }}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>
          <div class="col-md-6 col-sm-12 col-xs-12">
            <form-field :label="'Product Name'" :cols="[3, 9]" :v="formValidate$" field="product_name">
              <InputText v-model="field.product_name" placeholder="Product Name" />
            </form-field>
          </div>
          <div class="col-md-6 col-sm-12 col-xs-12">
            <form-field :label="'Product Code'" :cols="[3, 9]" :v="formValidate$" field="product_code">
              <InputText v-model="field.product_code" placeholder="Product Code" />
            </form-field>
          </div>
          <div class="col-md-6 col-sm-12 col-xs-12">
            <form-field :label="'Product Asset Type'" :cols="[3, 9]" :v="formValidate$" field="criteria.product_type">
              <Dropdown
                v-model="field.product_type"
                :options="assetType"
                optionValue="code"
                optionLabel="name"
                placeholder="Select Product Asset Type"
              />
            </form-field>
          </div>
          <div class="col-md-6 col-sm-12 col-xs-12">
            <form-field :label="'Product Sales Type'" :cols="[3, 9]" :v="formValidate$" field="criteria.sales_type">
              <Dropdown
                v-model="field.sales_type"
                :options="sales_type"
                optionValue="code"
                optionLabel="name"
                placeholder="Select Product Sales Type"
              />
            </form-field>
          </div>
          <div class="col-md-6 col-sm-12 col-xs-12">
            <form-field :label="'Detail'" :cols="[3, 9]">
              <InputText v-model="field.product_detail" />
            </form-field>
          </div>
          <div class="col-md-6 col-sm-12 col-xs-12"></div>

          <div class="col-md-6 col-sm-12 col-xs-12">
            <form-field :label="'Recomented Detail'" style="text-align: top" :cols="[3, 9]">
              <textarea v-model="field.product_detail_recommend" col="30" rows="3" />
            </form-field>
          </div>
          <div class="col-md-6 col-sm-12 col-xs-12"></div>
        </div>
      </div>
    </form>
  </Panel>
  <Panel :header="'Brand/Model'" class="p-0 mb-3" :toggleable="true" :collapsed="collapse">
    <div class="col-12">
      <div class="row">
        <div class="col-md-6 col-sm-12 col-xs-12">
          <form-field :label="'Brand'" :cols="[3, 9]" :v="formValidate$" field="brand_id">
            <Dropdown
              v-model="field.brand_id"
              optionLabel="name"
              optionValue="code"
              placeholder="Please select Brand"
              :options="brand"
              @change="optionCondition(field.brand_id, 'model_id')"
            />
          </form-field>
        </div>
        <div class="col-md-6 col-sm-12 col-xs-12">
          <form-field :label="'Model'" :cols="[3, 9]" :v="formValidate$" field="model_id">
            <Dropdown
              v-model="field.model_id"
              optionLabel="name"
              optionValue="code"
              :options="model.model_id"
              :disabled="!!!field.brand_id || _m.model_id?.length < 1"
              placeholder="Please select Model"
            />
          </form-field>
        </div>
        <div class="col-md-6 col-sm-12 col-xs-12">
          <form-field :label="'Asset Type'" :cols="[3, 9]" :v="formValidate$" field="asset_type_id">
            <Dropdown
              v-model="field.asset_type_id"
              optionLabel="name"
              optionValue="code"
              :options="asset_type_category"
              placeholder="Please select Asset Type"
              @change="optionConditionAsset(field.asset_type_id, 'category_id')"
            />
          </form-field>
        </div>
        <div class="col-md-6 col-sm-12 col-xs-12">
          <form-field :label="'Category'" :cols="[3, 9]" :v="formValidate$" field="category_id">
            <Dropdown
              v-model="field.category_id"
              optionLabel="name"
              optionValue="code"
              :options="assetType_category.category_id"
              placeholder="Please select Category"
              :disabled="!!!field.asset_type_id || _m.category_id?.length < 1"
            />
          </form-field>
        </div>
      </div>
    </div>
  </Panel>

  <Panel :header="'Options'" class="p-0 mb-3" :toggleable="true" :collapsed="collapse">
    <div class="col-12">
      <div class="row">
        <div class="col-md-6 col-sm-12 col-xs-12">
          <!-- option 1 -->
          <div class="row">
            <form-field :label="'Option Name 1'" :cols="[3, 9]" :v="formValidate$" field="option1">
              <InputText v-model="field.option1" placeholder="Name" />
            </form-field>

            <!-- <div class="col-sm-3" style="text-align: right" :v="formValidate$" field="option1">Option Name 1:</div>
            <div class="col-sm-9">
              <div class="p-inputgroup flex-1">
                <InputText v-model="field.option1" placeholder="Name" />
              </div>
            </div> -->
          </div>
          <div class="row mt-1">
            <!-- {{ items1 }} -->
            <div v-for="item in items1" :key="item.id">
              <div class="row mt-1">
                <div class="col-sm-3" style="text-align: right">value {{ item.id }}</div>
                <div class="col-sm-9">
                  <div class="p-inputgroup flex-1">
                    <InputText v-model="item.option_value1" placeholder="Option" :onchange="onChange1" />
                    <Button
                      icon="pi pi-trash"
                      :disabled="createdMode ? false : true"
                      @click="removeItem1(item.id)"
                      class="p-button-outlined p-button-danger"
                      severity="danger"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="row mt-1">
            <div class="col-sm-3"></div>
            <div class="col-sm-9">
              <Button icon="pi pi-plus" @click="addOption1()" class="p-button p-component-primary p-button-outlined-primary" />
            </div>
          </div>
        </div>
        <!-- option 2 -->
        <div class="col-md-6 col-sm-12 col-xs-12">
          <div class="row">
            <div class="col-sm-3" style="text-align: right">Option Name 2:</div>
            <div class="col-sm-9">
              <div class="p-inputgroup flex-1">
                <InputText v-model="field.option2" placeholder="Name" />
              </div>
            </div>
          </div>
          <!-- {{ items2 }} -->
          <div v-for="item in items2" :key="item.id">
            <div class="row mt-1">
              <div class="col-sm-3" style="text-align: right">value {{ item.id }}</div>
              <div class="col-sm-9">
                <div class="p-inputgroup flex-1">
                  <InputText v-model="item.option_value2" placeholder="Option" :onchange="onChange2" />
                  <Button
                    icon="pi pi-trash"
                    :disabled="createdMode ? false : true"
                    @click="removeItem2(item.id)"
                    class="p-button-outlined p-button-danger"
                    severity="danger"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="row mt-1">
            <div class="col-sm-3"></div>
            <div class="col-sm-9">
              <Button
                icon="pi pi-plus"
                :disabled="items1.length > 0 ? false : true"
                @click="addOption2()"
                class="p-button p-component-primary p-button-outlined-primary"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </Panel>

  <Panel :header="'Sale Info'" class="p-0 mb-3" :toggleable="true" :collapsed="collapse">
    <div class="col-12">
      <div class="card p-fluid">
        <DataTable :value="products" editMode="cell" tableClass="editable-cells-table" @cell-edit-complete="onCellEditComplete">
          <Column header="SKU img">
            <template #body="slotProps">
              {{ slotProps.index + 1 }}

              <!--:disabled="createdMode ? false : true"  <img :src="`/assets/Logo_N_Health1.png`" :alt="slotProps.data.image" class="shadow-2 border-round" style="width: 64px" /> -->
              <!-- <template v-for="(item, index) of dataSkuList" :key="index">
                <div class="p-2 surface-border surface-card rounded-3">
                  <div class="col-sm-12">
                    <Button icon="pi pi-times" class="p-button-danger p-button-rounded" />
                  </div>
                  <div>
                    <img class="w-100 mb-2 product-image" :src="item.product_image_src" :alt="item.product_name" />
                  </div>
                </div>
              </template> -->
            </template>
          </Column>
          <Column v-for="col of columns" :key="col.field" :field="col.field" :header="col.header">
            <template #editor="{ data, field }">
              <template v-if="field == 'price' || field == 'stock_qty'">
                <InputNumber v-model="data[field]" />
              </template>
              <template v-else-if="field == 'option1' || field == 'option_value1' || field == 'option_value2' || field == 'option2'">
                <InputText v-model="data[field]" :disabled="createdMode ? false : true" />
              </template>
              <template v-else-if="field == 'image'">
                <MyFileUpload
                  autoUpload
                  accept="image/*"
                  image
                  :showResult="false"
                  @setFiles="setImageObjectFiles"
                  @uploader="(f) => onUploadImageSKU(data, f)"
                />
                <template v-for="(item, index) of data.dataSkuList" :key="index">
                  <div class="p-2 surface-border surface-card rounded-3">
                    <div class="col-sm-12">
                      <Button icon="pi pi-times" @click="removeImageSku(item.uuid, data)" class="p-button-danger p-button-rounded" />
                    </div>
                    <div>
                      <img class="w-100 mb-2 product-image" :src="item.product_image_src" :alt="item.product_name" />
                    </div>
                  </div>
                </template>
              </template>
              <template v-else>
                <InputText v-model="data[field]" />
              </template>
            </template>
          </Column>
        </DataTable>
      </div>
      <hr />
      <div class="field">
        <label class="text-bold">Packet Size (mm):</label>
        <div class="row">
          <div class="col-sm-4 mt-2">
            <form-field :label="'Hight'" :cols="[3, 9]" :v="formValidate$" field="pack_height">
              <InputText v-model="field.pack_height" placeholder="Hight" />
            </form-field>
            <form-field :label="'Weight(Kg)'" :cols="[3, 9]" :v="formValidate$" field="weight">
              <InputNumber v-model="field.weight" placeholder="Weight" />
            </form-field>
          </div>
          <div class="col-sm-4 mt-2">
            <form-field :label="'Width'" :cols="[3, 9]" :v="formValidate$" field="pack_width">
              <InputText v-model="field.pack_width" placeholder="Width" />
            </form-field>
            <form-field :label="'Unit'" :cols="[3, 9]" :v="formValidate$" field="unit">
              <InputText v-model="field.unit" placeholder="Unit" />
            </form-field>
          </div>
          <div class="col-sm-4 mt-2">
            <form-field :label="'Length'" :cols="[3, 9]" :v="formValidate$" field="pack_length">
              <InputText v-model="field.pack_length" placeholder="Length" />
            </form-field>
          </div>
          <div class="col-sm-4 mt-2"></div>
        </div>
      </div>
      <!-- 
      <div class="col-sm-12">
        <div class="row col-sm-4 mt-2">
          <form-field :cols="[3, 9]" :label="'Warehouse'">
            <SelectButton class="product-variant" v-model="field.rental" :options="['Internal', 'NH']" aria-labelledby="basic" />
          </form-field>
        </div>
        <div class="row col-sm-4 mt-2">
          <form-field :cols="[3, 9]">
            <Dropdown
              v-model="selectedAssetCategory"
              :options="assetCategoryList"
              optionLabel="name"
              placeholder="Please Select Warehouse"
              @change="listCriteria.category_id = selectedAssetCategory.code"
            />
          </form-field>
        </div>
      </div> -->

      <template>
        <div class="card flex justify-content-center">
          <Toast />
          <div class="flex flex-wrap gap-2"></div>
        </div>
      </template>
      <form-field>
        <div class="col-sm-12 middle-right my-2">
          <div>
            <Button :label="$t('general.save')" class="p-button-success" icon="pi pi-check" @click="save" />
          </div>
        </div>
      </form-field>
    </div>
  </Panel>

  <div class="p-0 mb-5">
    <Button :label="$t('general.back')" class="" icon="pi pi-arrow-left" @click="goBack" />
  </div>
</template>
<script lang="ts">
import { httpService, withFileUpload, getDownloadfile, getImage } from "@/services";
import { OptionsList } from "@/model/AssetModel";
import { touch, swalMsg } from "@/utils";
import useVuelidate from "@vuelidate/core";
import { watch } from "@vue/runtime-core";
import { required } from "@vuelidate/validators";
import { computed, h, reactive, ref } from "vue";
import { useToast } from "primevue/usetoast";
import MyFileUpload from "@/components/content/UploadFormV3.vue";

export default {
  name: "product",
  components: {
    MyFileUpload,
  },
  setup() {
    const formValidate$ = useVuelidate();
    const toast = useToast();
    const selectOption: any = reactive({
      product_type: null,
      brand_id: null,
      model_id: null,
      asset_type_id: null,
    });
    return {
      selectOption,
      formValidate$,
      toast,
    };
  },
  beforeMount() {
    this.formValidate$ = useVuelidate(this.validate, this.field);
    watch(() => [{ ...this.field }, this.formValidate$], touch);
  },
  watch: {},
  async mounted() {
    this.secLists = { ...this.selectOption };
    this._m = { ...this.selectOption };
    this.assetTypeList().then((r: OptionsList[]) => {
      this.secLists.asset_type_id = r;
    });
    this.categoryList().then((r: OptionsList[]) => {
      this.secLists.category_id = r;
    });
    this.brandsList().then((r: OptionsList[]) => {
      this.secLists.brand_id = r;
    });
    this.modelList().then((r: OptionsList[]) => {
      this.secLists.model_id = r;
    });
    this.products = [];
    this.getProductAssetTypeOptions();
    this.getSalesTypeOptions();
    if (!this.createdMode) {
      await this.getData(this.config_id);
    }
  },
  data() {
    return {
      collapse: false,
      config_id: String(this.$route.params.id),
      createdMode: !this.$route.params.id,
      field: {
        product_name: null,
        product_code: null,
        product_type: null,
        option2: null,
        option1: null,
        pack_height: null,
        pack_width: null,
        pack_length: null,
        weight: null,
        product_detail: null,
        product_detail_recommend: null,
        unit: null,
        sales_type: null,
        brand_id: null,
        model_id: null,
        asset_type_id: null,
        category_id: null,
      },
      _m: null,
      secLists: null,
      brand: [],
      sales_type: [],
      asset_type_category: [],
      model: reactive([] as any),
      assetType_category: reactive([] as any),
      assetType: [],
      validate: {
        product_name: { required },
        product_code: { required },
        product_type: { required },
        option1: { required },
        pack_height: { required },
        pack_width: { required },
        pack_length: { required },
        weight: { required },
        unit: { required },
        brand_id: { required },
        model_id: { required },
        asset_type_id: { required },
        category_id: { required },
      },
      criteria: {
        brand_id: null,
        model_id: null,
        asset_type_id: null,
        category_id: null,
        product_type: null,
      },
      columns: ref([
        { field: "image", header: "Image" },
        { field: "option1", header: "Option1" },
        { field: "option_value1", header: "OptionValue1" },
        { field: "option2", header: "Option2" },
        { field: "option_value2", header: "OptionValue2" },
        { field: "price", header: "Price/Mouth" },
        { field: "stock_qty", header: "Stock" },
        { field: "sku_no", header: "SKU" },
        { field: "barcode", header: "Barcode" },
      ]),
      products: ref(),
      option1: reactive([]),
      option2: reactive([]),
      items1: reactive([]),
      items2: reactive([]),
      mergedArray: reactive([]),
      items3: [],
      product_asset_type: null,
      product_asset_type_code: null,
      product_asset_type_list: [],
      imageObjectFiles: {},
      dataList: [],
      dataSkuList: [],
    };
  },
  methods: {
    optionCondition(id: any, field: string) {
      //debugger;
      this.field[field] = null;
      this.model[field] = this.secLists[field].filter((f: OptionsList) => f.key == id);
      if (this.model[field].length === 1) this.field[field] = this.model[field][0].code;
    },
    optionConditionAsset(id: any, field: string) {
      this.field[field] = null;
      this.assetType_category[field] = this.secLists[field].filter((f: OptionsList) => f.key == id);
      if (this.assetType_category[field].length === 1) this.field[field] = this.assetType_category[field][0].code;
    },
    async onUploadImage(formData) {
      return httpService.post("api/Products/UploadImage", formData, { ...withFileUpload, load: false }).then((res) => {
        this.dataList = res.data.file_result;
        this.onGetImage();
        return res;
      });
    },
    async onUploadImageSKU(data, formData) {
      return httpService.post("api/Products/UploadImage", formData, { ...withFileUpload, load: false }).then((res) => {
        // this.dataSkuList = res.data.file_result;
        data.dataSkuList = res.data.file_result;

        this.onGetImageSKU(data);
        return res;
      });
    },
    removeImageSku(e, data) {
      //debugger;
      return (data.dataSkuList = []);
    },
    async DownloadImage(e) {
      const obj_param = {
        file_path: e.file_path,
        file_name: e.file_name,
        content_type: e.content_type,
      };
      getDownloadfile("api/Products/DownloadImage", { ...obj_param });
    },
    setImageObjectFiles(event) {
      this.imageObjectFiles = event;
    },
    async getData(config_id) {
      await httpService.get(`api/Products/${config_id}`).then((res) => {
        this.field = res.data;
        this.field.product_type = res.data.product_asset_type;
        this.field.sales_type = res.data.sales_type;
        this.field.brand_id = res.data.brand_id;
        this.optionCondition(res.data.brand_id, "model_id");
        this.optionConditionAsset(res.data.product_type, "category_id");
        this.field.model_id = res.data.model_id;
        this.field.asset_type_id = res.data.product_type;
        this.field.category_id = res.data.product_category;
        if (res.data.skuDetail.length > 0) {
          this.products = res.data.skuDetail;
          this.field.weight = res.data.skuDetail[0].weight;
          this.field.pack_length = res.data.skuDetail[0].pack_length;
          this.field.pack_height = res.data.skuDetail[0].pack_height;
          this.field.pack_width = res.data.skuDetail[0].pack_width;
          this.field.unit = res.data.skuDetail[0].unit;
          this.field.option1 = res.data.skuDetail[0].option1;
          this.field.option2 = res.data.skuDetail[0].option2;

          // this.items1 = res.data.skuDetail;
          // this.items2 = res.data.skuDetail;
          // this.items3 = res.data.skuDetail;
          res.data.skuDetail.forEach((currentElement, index) => {
            this.items1.push({ ...currentElement, id: index + 1 });
          });
        }
      });
    },
    onChange1(value) {},
    onChange2(value) {
      this.items3 = [];
      this.items2.forEach((element) => {
        this.items1.forEach((els, index) => {
          this.items3.push({
            id: els["id"],
            option1: els["option1"],
            option_value1: els["option_value1"],
            option2: element["option2"],
            option_value2: element["option_value2"],
            price: "",
            stock_qty: "",
            sku_no: "",
            barcode: "",
          });
        });
      });
      this.products = [];
      this.products = this.items3;
    },

    async getProductAssetTypeOptions() {
      await httpService.get(`api/DataOptions/ProductAssetType`).then((res) => {
        if (res.data.length > 0) {
          this.assetType = res.data;
          this.field.product_type = res.data[0].code;
        }
      });
    },
    async getSalesTypeOptions() {
      await httpService.get(`api/DataOptions/SalesType`).then((res) => {
        if (res.data.length > 0) {
          this.sales_type = res.data;
          this.field.sales_type = res.data[0].code;
        }
      });
    },
    reset() {},
    goBack() {
      this.$router.push({ path: "/product/product-manage/" });
    },
    async categoryList() {
      let _res = await httpService.get("api/AssetCategory/Options");
      this.assetType_category = _res.data;
      return _res.data as OptionsList[];
    },
    async brandsList() {
      let _res = await httpService.get("api/Brands/Options");
      this.brand = _res.data;
      return _res.data as OptionsList[];
    },
    async modelList() {
      let _res = await httpService.get("api/Models/Options");
      this.model = _res.data;
      return _res.data as OptionsList[];
    },
    async assetTypeList() {
      let _res = await httpService.get("api/AssetType/Options");
      this.asset_type_category = _res.data;
      return _res.data as OptionsList[];
    },
    addOption1() {
      this.items1.push({
        id: this.items1.length + 1,
        option1: this.field.option1,
        option_value1: "",
        price: "",
        stock_qty: "",
        sku_no: "",
        barcode: "",
      });
      this.convertOptionValue();
    },
    addOption2() {
      this.items2.push({
        id: this.items2.length + 1,
        option2: this.field.option2,
        option_value2: "",
        price: "",
        stock_qty: "",
        sku_no: "",
        barcode: "",
      });
      this.convertOptionValue();
    },
    removeItem2(id) {
      this.items2 = this.items2.filter((item) => item.id !== id);
      this.convertOptionValue();
    },
    removeItem1(id) {
      //debugger;
      this.items1 = this.items1.filter((item) => item.id !== id);
      this.convertOptionValue();
    },
    convertOptionValue() {
      this.mergedArray = [...this.items1, ...this.items2];
      this.products = this.mergedArray;
    },
    async save() {
      const result = await this.formValidate$.$validate();
      //debugger;
      const hasEmptyOptionValue1 = this.items1.some((item) => !item.option_value1);
      const hasEmptyOptionValue2 = this.items2.some((item) => !item.option_value2);
      if (!result) {
        swalMsg.warn("Please fill the data remaining");
        return;
      } else if (this.items1.length == 0 || hasEmptyOptionValue1) {
        swalMsg.warn("Please add option value 1");
        return;
      } else {
        const model = { ...this.field };
        const criteria_model = { ...this.criteria };

        var packete_size = {
          pack_height: this.field.pack_height,
          pack_width: this.field.pack_width,
          pack_length: this.field.pack_length,
          weight: this.field.weight,
          unit: this.field.unit,
        };

        if (this.items2.length == 0) {
          for (var i = 0; i < this.items1.length; i++) {
            Object.assign(this.items1[i], packete_size);
          }
        }
        for (var i = 0; i < this.items3.length; i++) {
          Object.assign(this.items3[i], packete_size);
        }

        if (this.items2.length == 0) {
          this.items3 = this.items1;
        }
        const sku_detail = this.items3;
        const hasEmptyValue = sku_detail.some((item) => !item.sku_no || !item.barcode || !item.stock_qty || !item.price);
        if (hasEmptyValue) {
          this.toast.add({
            severity: "error",
            summary: "sku_no ,stock_qty, price and Barcode is require",
            detail: "This is message alert",
            life: 5000,
          });
        } else {
          var model_action = {};
          if (this.createdMode) {
            model_action = {
              skuDetail: sku_detail,
              product_code: model.product_code,
              product_name: model.product_name,
              product_detail: model.product_detail,
              product_detail_recommend: model.product_detail_recommend,
              product_asset_type: model.product_type,
              product_type: model.asset_type_id,
              product_category: model.category_id,
              brand_id: model.brand_id,
              model_id: model.model_id,
              sales_type: model.sales_type,
            };
          } else {
            model_action = {
              skuDetail: sku_detail,
              product_code: model.product_code,
              product_name: model.product_name,
              product_detail: model.product_detail,
              product_detail_recommend: model.product_detail_recommend,
              product_asset_type: model.product_type,
              product_type: model.asset_type_id,
              product_category: model.category_id,
              brand_id: model.brand_id,
              model_id: model.model_id,
              sales_type: model.sales_type,
              uuid: this.config_id,
            };
          }

          httpService[this.createdMode ? "post" : "put"](`api/Products`, model_action).then((response) => {
            if (response.result) {
              swalMsg.result(response, "Save Success", () => {
                this.goBack();
              });
            }
          });
        }
      }
    },
    async onGetImage() {
      for (let product of this.dataList) {
        let src = null;
        let img = "../assets/no-image.jpg";
        product.product_image_src = img;
        getImage(`api/Products/download/${product.uuid}`, {}).then((res) => {
          src = res;
          if (src) img = src;
          product.product_image_src = img;
        });
      }
    },
    async onGetImageSKU(data) {
      let src = null;
      let img = "../assets/no-image.jpg";
      for (let product of data.dataSkuList) {
        try {
          getImage(`api/Products/download/${product.uuid}`, {}).then((res) => {
            src = res;
            if (src) img = src;
            product.product_image_src = img;
          });

          // const res = await getImage(`api/Products/download/${product.uuid}`);
          // console.log(res, "onGetImageSKU");
          // product.product_image_src = res;
        } catch (err) {
          product.product_image_src = "../assets/no-image.jpg";
        }
      }

      // :src="item.product_image_src"

      // for (let product of data.dataSkuList) {
      //   let src = null;
      //   let img = "../assets/no-image.jpg";
      //   product.product_image_src = img;
      //   console.log(product.uuid, "product_image");
      //   getImage(`api/Products/download/${product.uuid}`, {}).then((res) => {
      //     src = res;
      //     if (src) img = src;
      //     product.product_image_src = img;
      //   });
      // }
    },
    async removeUploadFile(e) {},
    onCellEditComplete(event) {
      let { data, newValue, newData, index, field } = event;
      this.products[index] = newData;

      // switch (field) {
      //   case "stock_qty":
      //     // if (isPositiveInteger(newValue)) data[field] = newValue;
      //     // else event.preventDefault();
      //     data[field] = newValue;
      //     break;
      //   case "sku_no":
      //     // if (isPositiveInteger(newValue)) data[field] = newValue;
      //     data[field] = newValue;
      //     // else event.preventDefault();
      //     break;
      //   case "barcode":
      //     data[field] = newValue;
      //     break;
      //   case "price":
      //     data[field] = newValue;
      //     break;
      //   case "option1":
      //     // if (isPositiveInteger(newValue)) data[field] = newValue;
      //     // else event.preventDefault();
      //     break;
      //   case "option2":
      //     // if (isPositiveInteger(newValue)) data[field] = newValue;
      //     // else event.preventDefault();
      //     break;
      //   case "option_value1":
      //     // if (isPositiveInteger(newValue)) data[field] = newValue;
      //     // else event.preventDefault();
      //     break;
      //   case "option_value2":
      //     // if (isPositiveInteger(newValue)) data[field] = newValue;
      //     // else event.preventDefault();
      //     break;
      //   case "image":
      //     data = newData;
      //     break;
      //   default:
      //     data[field] = newValue;
      //     // if (newValue.trim().length > 0) data[field] = newValue;
      //     // else event.preventDefault();
      //     break;
      // }
    },
  },
};
</script>

<style scope>
.p-fileupload-content {
  background: #ffffff;
  padding: 2rem 1rem;
  border: 1px solid #dee2e6;
  color: #495057;
  border-bottom-right-radius: 6px;
  border-bottom-left-radius: 6px;
  height: 210px;
  overflow: overlay;
}
.btn-dott {
  border-radius: 8px !important;
  border: 2px dotted #0d9488 !important;
  height: 30px !important;
}
</style>
