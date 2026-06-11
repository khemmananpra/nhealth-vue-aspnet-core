<template>
  <div class="containers-md asset-add py-3">
    <Accordion :multiple="true" :activeIndex="isOpenTab" lazy>
      <AccordionTab :header="$t('asset.add.head.asset')">
        <template #header v-if="getIsOptional('asset')">
          <span class="fst-italic optional-text ms-1"> - Optional</span>
        </template>
        <div class="col-12">
          <div class="container">
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.item_no')" :cols="[3, 9]" :v="formValidate$" field="item_no">
                  <InputText v-model="criteria.item_no" :placeholder="`${$t('general.input')} ${$t('asset.item_no')}`" />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.asset_type')" :cols="[3, 9]" :v="formValidate$" field="asset_type_id">
                  <Dropdown
                    v-model="criteria.asset_type_id"
                    optionLabel="name"
                    optionValue="code"
                    :options="secLists.asset_type_id"
                    :placeholder="`${$t('general.choose')} ${$t('asset.asset_type')}`"
                    @change="optionCondition(criteria.asset_type_id, 'category_id')"
                  />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.code')" :cols="[3, 9]" :v="formValidate$" field="code">
                  <InputText v-model="criteria.code" :placeholder="`${$t('general.input')} ${$t('asset.code')}`" />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.category')" :cols="[3, 9]" :v="formValidate$" field="category_id">
                  <Dropdown
                    v-model="criteria.category_id"
                    optionLabel="name"
                    optionValue="code"
                    :options="_m.category_id"
                    :placeholder="`${$t('general.choose')} ${$t('asset.category')}`"
                    :disabled="!!!criteria.asset_type_id || _m.category_id?.length < 1"
                  />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.status')" :cols="[3, 9]" :v="formValidate$" field="asset_status">
                  <Dropdown
                    v-model="criteria.asset_status"
                    optionLabel="name"
                    optionValue="code"
                    :options="secLists.asset_status"
                    :placeholder="`${$t('general.choose')} ${$t('asset.status')}`"
                  />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.sku')" :cols="[3, 9]" :v="formValidate$" field="sku">
                  <InputText v-model="criteria.sku" :placeholder="`${$t('general.input')} ${$t('asset.sku')}`" />
                </form-field>
              </div>
            </div>
          </div>
        </div>
      </AccordionTab>

      <AccordionTab :header="$t('asset.add.head.brand_and_model')">
        <template #header v-if="getIsOptional('brand_and_model')">
          <span class="fst-italic optional-text ms-1"> - Optional</span>
        </template>
        <div class="col-12">
          <div class="container">
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.brand')" :cols="[3, 9]">
                  <Dropdown
                    v-model="criteria.brand_id"
                    optionLabel="name"
                    optionValue="code"
                    :options="secLists.brand_id"
                    :placeholder="`${$t('general.choose')} ${$t('asset.brand')}`"
                    @change="optionCondition(criteria.brand_id, 'model_id')"
                  />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.model')" :cols="[3, 9]">
                  <Dropdown
                    v-model="criteria.model_id"
                    optionLabel="name"
                    optionValue="code"
                    :options="_m.model_id"
                    :placeholder="`${$t('general.choose')} ${$t('asset.model')}`"
                    :disabled="!!!criteria.brand_id || _m.model_id?.length < 1"
                  />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.serial_number')" :cols="[3, 9]">
                  <InputText v-model="criteria.serial_no" :placeholder="`${$t('general.input')} ${$t('asset.serial_number')}`" />
                </form-field>
              </div>
            </div>
          </div>
        </div>
      </AccordionTab>

      <AccordionTab :header="$t('asset.add.head.warranty_info')">
        <template #header v-if="getIsOptional('warranty_info')">
          <span class="fst-italic optional-text ms-1"> - Optional</span>
        </template>
        <div class="col-12">
          <div class="container">
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.warranty_period')" :cols="[3, 9]">
                  <div class="w-100 d-flex align-items-center gap-2">
                    <InputNumber
                      class="w-100"
                      v-model="criteria.warranty_period"
                      :placeholder="`${$t('general.input')} ${$t('asset.warranty_period')}`"
                    />
                    <strong>Month</strong>
                  </div>
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.warranty_start_date')" :cols="[3, 9]">
                  <Calendar
                    v-model="criteria.warranty_start_date"
                    new
                    Date="dd/mm/yy"
                    :showIcon="true"
                    :placeholder="`${$t('general.choose')} ${$t('asset.warranty_start_date')}`"
                  />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.warranty_end_date')" :cols="[3, 9]">
                  <Calendar
                    v-model="criteria.warranty_end_date"
                    new
                    Date="dd/mm/yy"
                    :showIcon="true"
                    :placeholder="`${$t('general.choose')} ${$t('asset.warranty_end_date')}`"
                  />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.warranty_pm')" :cols="[3, 9]">
                  <InputText v-model="criteria.warranty_pm" :placeholder="`${$t('general.input')} ${$t('asset.warranty_pm')}`" />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.warranty_cal')" :cols="[3, 9]">
                  <InputText v-model="criteria.warranty_cal" :placeholder="`${$t('general.input')} ${$t('asset.warranty_cal')}`" />
                </form-field>
              </div>
            </div>
          </div>
        </div>
      </AccordionTab>

      <AccordionTab :header="$t('asset.add.head.location')">
        <template #header v-if="getIsOptional('location')">
          <span class="fst-italic optional-text ms-1"> - Optional</span>
        </template>
        <div class="col-12">
          <div class="container">
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.hospital')" :cols="[3, 9]">
                  <InputText v-model="criteria.hospital_name" :placeholder="`${$t('general.input')} ${$t('asset.hospital')}`" />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.business')" :cols="[3, 9]">
                  <Dropdown
                    v-model="criteria.bu_id"
                    optionLabel="name"
                    optionValue="code"
                    :options="secLists.bu_id"
                    :placeholder="`${$t('general.choose')} ${$t('asset.business')}`"
                  />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.department')" :cols="[3, 9]">
                  <Dropdown
                    v-model="criteria.department_id"
                    optionLabel="name"
                    optionValue="code"
                    :options="secLists.department_id"
                    :placeholder="`${$t('general.choose')} ${$t('asset.department')}`"
                  />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.building')" :cols="[3, 9]">
                  <Dropdown
                    v-model="criteria.building_id"
                    optionLabel="name"
                    optionValue="code"
                    :options="secLists.building_id"
                    :placeholder="`${$t('general.choose')} ${$t('asset.building')}`"
                  />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.floor')" :cols="[3, 9]">
                  <InputText v-model="criteria.floor" :placeholder="`${$t('general.input')} ${$t('asset.floor')}`" />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.room')" :cols="[3, 9]">
                  <InputText v-model="criteria.room" :placeholder="`${$t('general.input')} ${$t('asset.room')}`" />
                </form-field>
              </div>
            </div>
          </div>
        </div>
      </AccordionTab>

      <AccordionTab :header="$t('asset.add.head.pm_cal')">
        <template #header v-if="getIsOptional('pm_cal')">
          <span class="fst-italic optional-text ms-1"> - Optional</span>
        </template>
        <div class="col-12">
          <div class="container">
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.personal_in_charge')" :cols="[3, 9]">
                  <InputText v-model="criteria.personal_in_charge" :placeholder="`${$t('general.input')} ${$t('asset.personal_in_charge')}`" />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.phone_no')" :cols="[3, 9]">
                  <InputText v-model="criteria.phone_no" :placeholder="`${$t('general.input')} ${$t('asset.phone_no')}`" />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.power_consumption')" :cols="[3, 9]">
                  <InputText v-model="criteria.power_consumption" :placeholder="`${$t('general.input')} ${$t('asset.power_consumption')}`" />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.risk_level')" :cols="[3, 9]">
                  <Dropdown
                    v-model="criteria.risk_level"
                    optionLabel="name"
                    optionValue="code"
                    :options="secLists.riskLevelList"
                    :placeholder="`${$t('general.choose')} ${$t('asset.risk_level')}`"
                  />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.classification')" :cols="[3, 9]">
                  <InputText v-model="criteria.classification" :placeholder="`${$t('general.input')} ${$t('asset.classification')}`" />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.estimated_use_life')" :cols="[3, 9]">
                  <InputText v-model="criteria.estimated_use_life" :placeholder="`${$t('general.input')} ${$t('asset.estimated_use_life')}`" />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.pm_period')" :cols="[3, 9]">
                  <div class="w-100 d-flex align-items-center gap-2">
                    <InputNumber class="w-100" v-model="criteria.pm_period" :placeholder="`${$t('general.input')} ${$t('asset.pm_period')}`" />
                    <strong>Month</strong>
                  </div>
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.cal_period')" :cols="[3, 9]">
                  <div class="w-100 d-flex align-items-center gap-2">
                    <InputNumber class="w-100" v-model="criteria.cal_period" :placeholder="`${$t('general.input')} ${$t('asset.cal_period')}`" />
                    <strong>Month</strong>
                  </div>
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.pm_engineer_team')" :cols="[3, 9]">
                  <InputText v-model="criteria.pm_engineer_team" :placeholder="`${$t('general.input')} ${$t('asset.pm_engineer_team')}`" />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.cal_engineer_team')" :cols="[3, 9]">
                  <InputText v-model="criteria.cal_engineer_team" :placeholder="`${$t('general.input')} ${$t('asset.cal_engineer_team')}`" />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.vendor_pm')" :cols="[3, 9]">
                  <InputText v-model="criteria.vendor_pm" :placeholder="`${$t('general.input')} ${$t('asset.vendor_pm')}`" />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.vendor_cal')" :cols="[3, 9]">
                  <InputText v-model="criteria.vendor_cal" :placeholder="`${$t('general.input')} ${$t('asset.vendor_cal')}`" />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.tor')" :cols="[3, 9]">
                  <InputText v-model="criteria.tor" :placeholder="`${$t('general.input')} ${$t('asset.tor')}`" />
                </form-field>
              </div>
            </div>
          </div>
        </div>
      </AccordionTab>

      <AccordionTab :header="$t('asset.add.head.purchase_info')">
        <template #header v-if="getIsOptional('purchase_info')">
          <span class="fst-italic optional-text ms-1"> - Optional</span>
        </template>
        <div class="col-12">
          <div class="container">
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.purchase_date')" :cols="[3, 9]">
                  <Calendar
                    v-model="criteria.purchase_date"
                    new
                    Date="dd/mm/yy"
                    :showIcon="true"
                    :placeholder="`${$t('general.choose')} ${$t('asset.purchase_date')}`"
                  />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.price')" :cols="[3, 9]">
                  <InputNumber
                    v-model="criteria.price"
                    mode="decimal"
                    :minFractionDigits="2"
                    :placeholder="`${$t('general.input')} ${$t('asset.price')}`"
                  />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.receive_date')" :cols="[3, 9]">
                  <Calendar
                    v-model="criteria.receive_date"
                    new
                    Date="dd/mm/yy"
                    :showIcon="true"
                    :placeholder="`${$t('general.choose')} ${$t('asset.receive_date')}`"
                  />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.registeration_date')" :cols="[3, 9]">
                  <Calendar
                    v-model="criteria.registeration_date"
                    new
                    Date="dd/mm/yy"
                    :showIcon="true"
                    :placeholder="`${$t('general.choose')} ${$t('asset.registeration_date')}`"
                  />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.supplier')" :cols="[3, 9]">
                  <InputText v-model="criteria.supplier" :placeholder="`${$t('general.input')} ${$t('asset.supplier')}`" />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.ownership')" :cols="[3, 9]">
                  <InputText v-model="criteria.ownership" :placeholder="`${$t('general.input')} ${$t('asset.ownership')}`" />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.po_no')" :cols="[3, 9]">
                  <InputText v-model="criteria.po_no" :placeholder="`${$t('general.input')} ${$t('asset.po_no')}`" />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.contract_no')" :cols="[3, 9]">
                  <InputText v-model="criteria.contract_no" :placeholder="`${$t('general.input')} ${$t('asset.contract_no')}`" />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.invoice_no')" :cols="[3, 9]">
                  <InputText v-model="criteria.invoice_no" :placeholder="`${$t('general.input')} ${$t('asset.invoice_no')}`" />
                </form-field>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.document_no')" :cols="[3, 9]">
                  <InputText v-model="criteria.document_no" :placeholder="`${$t('general.input')} ${$t('asset.document_no')}`" />
                </form-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <form-field :label="$t('asset.manufacturing_country')" :cols="[3, 9]">
                  <InputText v-model="criteria.manufacturing_country" :placeholder="`${$t('general.input')} ${$t('asset.manufacturing_country')}`" />
                </form-field>
              </div>
            </div>
          </div>
        </div>
      </AccordionTab>

      <AccordionTab :header="$t('asset.add.head.approve_info')">
        <template #header v-if="getIsOptional('approve_info')">
          <span class="fst-italic optional-text ms-1"> - Optional</span>
        </template>
        <div class="col-12">
          <div class="container">
            <div class="row">
              <div class="col-md-12 col-sm-12 col-xs-12">
                <div class="custom-field w-100 d-flex py-2">
                  <span class="col-sm-3 col-12 label text-nowrap overflow-hidden text-truncate">{{ $t("asset.item_no") }} : </span>
                  <Textarea
                    v-model="criteria.remark"
                    :autoResize="true"
                    rows="5"
                    :placeholder="`${$t('general.input')} ${$t('asset.item_no')}`"
                    style="min-height: 123px"
                  />
                </div>
              </div>
            </div>
            <div class="row">
              <div class="col-md-6 col-sm-12 col-xs-12">
                <div class="custom-field w-100 d-flex py-2">
                  <span class="col-sm-3 col-12 label text-nowrap overflow-hidden text-truncate">{{ $t("asset.enter_by") }} : </span>
                  <InputText v-model="username" :placeholder="`${$t('general.input')} ${$t('asset.enter_by')}`" readonly />
                </div>
              </div>
              <div class="col-md-6 col-sm-12 col-xs-12">
                <div class="custom-field w-100 d-flex py-2">
                  <span class="col-sm-3 col-12 label text-nowrap overflow-hidden text-truncate">{{ $t("asset.approve") }} : </span>
                  <InputText v-model="username" :placeholder="`${$t('general.input')} ${$t('asset.approve')}`" readonly />
                </div>
              </div>
            </div>
          </div>
        </div>
      </AccordionTab>
    </Accordion>
  </div>
  <div class="ontainers-md asset-add py-3">
    <div class="row">
      <div class="col-md-6 col-sm-12 col-xs-12 d-flex justify-content-start"></div>
      <div class="col-md-6 col-sm-12 col-xs-12 d-flex justify-content-end gap-3">
        <Button :label="$t('general.save')" class="p-button-success" icon="pi pi-check" @click="submited" />
        <Button :label="$t('general.cancel')" class="p-button-secondary" icon="pi pi-times" @click="cancel" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { AssetItemsGroup, OptionsList, AssetItemsUpdateEntity } from "@/model/AssetModel";
import { httpService } from "@/services";
import { swalMsg } from "@/utils";
import { Constant } from "@/utils/constant";
import useVuelidate from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { computed, h, reactive, ref } from "vue";
export default {
  setup() {
    const collapse = ref(false);

    const accdTabSetting: any[] = AssetItemsGroup;
    const validate = computed(() => {
      return {
        asset_type_id: { required },
        category_id: { required },
        item_no: { required },
        code: { required },
        asset_status: { required },
        sku: { required },
      };
    });
    const formValidate$ = useVuelidate();
    const selectOption: any = {
      asset_type_id: null,
      category_id: null,
      asset_status: null,
      brand_id: null,
      model_id: null,
      bu_id: null,
      department_id: null,
      building_id: null,
      risk_level: null,
    };
    const accdTabIndex: any[] = accdTabSetting.map((m, i) => i);
    return { collapse, accdTabSetting, accdTabIndex, selectOption, validate, formValidate$ };
  },
  data: () => ({
    _m: null,
    secLists: null,

    username: localStorage.getItem(Constant.STORAGE_USERNAME),
    criteria: null,
    acdIndex: null,
    uuid: null,
    isOpenTab: reactive([]),
  }),
  async beforeMount() {
    this.uuid = String(this.$route.params.uuid);
  },
  async mounted() {
    this.secLists = { ...this.selectOption };
    this._m = { ...this.selectOption };
    this.assetTypeList().then((r: OptionsList[]) => {
      this.secLists.asset_type_id = r;
    });
    this.categoryList().then((r: OptionsList[]) => {
      this.secLists.category_id = r;
      this._m.category_id = r;
    });
    this.brandsList().then((r: OptionsList[]) => {
      this.secLists.brand_id = r;
    });
    this.modelList().then((r: OptionsList[]) => {
      this.secLists.model_id = r;
      this._m.model_id = r;
    });
    this.businessUnitsList().then((r: OptionsList[]) => {
      this.secLists.bu_id = r;
    });
    this.buildingList().then((r: OptionsList[]) => {
      this.secLists.building_id = r;
    });
    this.departmentList().then((r: OptionsList[]) => {
      this.secLists.department_id = r;
    });
    this.secLists.asset_status = [
      { code: "active", name: "Active" },
      { code: "defactive", name: "Defactive" },
      { code: "wait decom", name: "Wait decom" },
      { code: "decommission", name: "Decommission" },
      { code: "active-ready to sell", name: "Active-ready to sell" },
      { code: "missing", name: "Missing" },
      { code: "plan to replace", name: "Plan to replace" },
    ];
    this.secLists.riskLevelList = [
      { code: "low", name: "Low" },
      // { code: "low_medium", name: "Low/Medium" },
      { code: "medium", name: "Medium" },
      // { code: "medium_high", name: "Medium/High" },
      { code: "high", name: "High" },
    ];
    await this.setting();
  },
  computed: {},
  methods: {
    optionCondition(id: any, field: string) {
      this.criteria[field] = null;
      this._m[field] = this.secLists[field].filter((f: OptionsList) => f.key == id);
      if (this._m[field].length === 1) this.criteria[field] = this._m[field][0].code;
    },
    async submited(): Promise<void> {
      const result = await this.formValidate$.$validate();
      if (!result) {
        swalMsg.warn("Please fill the data remaining");
        return;
      }
      swalMsg.confirm("Want to save it?", "Ok", async (r) => {
        if (r.isConfirmed) {
          let res = await httpService.put<Response, any>("api/AssetItems", this.criteria);
          if (res.code === 200) {
            this.cancel();
          }
        }
      });
    },
    async setting() {
      this.criteria = await this.getUpdate();
      this.acdIndex = [...this.accdTabIndex];
      this.isOpenTab = this.accdTabSetting.filter((f) => !f.isOptional).map((m: any, i: number) => i);
      let hasInput = this.checkDataforOpenTab();

      this.isOpenTab = [...new Set([...this.isOpenTab, ...hasInput])];
      /*for tab warranty */
      this.criteria.warranty_start_date = this.criteria.warranty_start_date ? new Date(this.criteria.warranty_start_date) : null;
      this.criteria.warranty_end_date = this.criteria.warranty_end_date ? new Date(this.criteria.warranty_end_date) : null;

      /*for tab purchase */
      this.criteria.registeration_date = this.criteria.registeration_date ? new Date(this.criteria.registeration_date) : null;
      this.criteria.purchase_date = this.criteria.purchase_date ? new Date(this.criteria.purchase_date) : null;
      this.criteria.receive_date = this.criteria.receive_date ? new Date(this.criteria.receive_date) : null;

      //this.optionCondition(this.criteria.asset_type_id, 'category_id');
      //this.optionCondition(this.criteria.brand_id, 'model_id');
      this.formValidate$ = useVuelidate(this.validate, this.criteria);
    },
    cancel() {
      this.$router.back();
    },
    getIsOptional(label: String): Boolean {
      const _isOp = this.accdTabSetting.filter((f) => f.tabName === label);
      return _isOp[0]?.isOptional as Boolean;
    },
    async assetTypeList() {
      let _res = await httpService.get("api/AssetType/Options");
      return _res.data as OptionsList[];
    },
    async categoryList() {
      let _res = await httpService.get("api/AssetCategory/Options");
      return _res.data as OptionsList[];
    },
    async brandsList() {
      let _res = await httpService.get("api/Brands/Options");
      return _res.data as OptionsList[];
    },
    async modelList() {
      let _res = await httpService.get("api/Models/Options");
      return _res.data as OptionsList[];
    },
    async departmentList() {
      let _res = await httpService.get("api/Department/Options");
      return _res.data as OptionsList[];
    },
    async buildingList() {
      let _res = await httpService.get("api/Building/Options");
      return _res.data as OptionsList[];
    },
    async businessUnitsList() {
      let _res = await httpService.get("api/BusinessUnits/Options");
      return _res.data as OptionsList[];
    },
    async getUpdate() {
      let _res = await httpService.get(`api/AssetItems/${this.uuid}`);
      return _res.data as AssetItemsUpdateEntity;
    },
    checkDataforOpenTab() {
      let _openIndex = [];
      for (let g in this.accdTabSetting) {
        const entName = this.accdTabSetting[g]?.entityName || [];
        for (let e of entName) {
          if (!!this.criteria[e]) {
            _openIndex = [..._openIndex, Number(g)];
            break;
          }
        }
      }
      return _openIndex;
    },
  },
};
</script>

<style lang="scss" scoped>
$labelWd: 100%;
$inputWd: 100%;

.asset-add {
  .custom-field {
    flex-wrap: wrap;
    align-items: baseline;

    span {
      text-align: start;
      flex: 0 0 $labelWd;
      padding: 0;
    }

    textarea,
    input {
      flex: 0 0 $labelWd;
    }
  }

  @media (min-width: 576px) {
    $labelWd: clamp(89.75px, 8.5943vw, 100%);

    .custom-field {
      flex-wrap: nowrap;

      span {
        text-align: end;
        flex: 0 0 $labelWd;
        padding: 0 20px;
      }

      textarea,
      input {
        flex: 0 0 calc(100% - $labelWd);
      }
    }
  }

  .optional-text {
    font-weight: 100;
    font-style: italic;
    color: #bdbec2;
    letter-spacing: 0.9px;
  }

  ::v-deep(.p-button-icon-only.p-datepicker-trigger) {
    height: 40px;
  }
}
</style>
