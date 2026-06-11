<template>
  <NHealthPage :title="$t('asset.pool_and_tag')" :on-load="onLoad">
    <div class="row">
      <div class="col">
        <FormSearch @on:search="dataTableRef?.search({ page_index: 0 }, true)" @on:clear="onClear">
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
                    :filter="true"
                    :style="{ height: '40px' }"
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
                    :filter="true"
                    :style="{ height: '40px' }"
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
                    :filter="true"
                    :style="{ height: '40px' }"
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
                    :filter="true"
                    :style="{ height: '40px' }"
                    reset-filter-on-hide
                  />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.tag')">
                  <InputText v-model="criteriaValue.tag_name" :placeholder="`${$t('general.input')} ${$t('asset.tag')}`" />
                </FormField>
              </div>
              <div class="col-12 col-md-6">
                <FormField :label="$t('asset.pool')">
                  <Dropdown
                    :options="assetPoolStatus"
                    optionLabel="label"
                    v-model="criteriaValue.asset_pool"
                    optionValue="key"
                    :placeholder="`${$t('general.choose')} ${$t('asset.pool')}`"
                    :style="{ height: '40px' }"
                  />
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
              data-key="asset_uuid"
              show-checkbox
            >
              <Column :header="$t('asset.asset_type')" field="asset_type_name_en"></Column>
              <Column :header="$t('asset.category')" field="category_name_en"></Column>
              <Column :header="$t('asset.brand')" field="brand_name_en"></Column>
              <Column :header="$t('asset.model')" field="model_name"></Column>
              <Column :header="$t('asset.serial_no')" field="serial_no"></Column>
              <Column :header="$t('asset.code')" field="code"></Column>
              <Column :header="$t('asset.status')" field="asset_status">
                <template #body="{ data }">
                  <span class="text-capitalize">{{ data.asset_status }}</span>
                </template>
              </Column>
              <!-- <Column header="Code" field="code"></Column>
              <Column header="SKU" field="sku_no"></Column> -->
              <Column :header="$t('asset.rent_status')" field="rental_status">
                <template #body="{ data }">
                  <span class="text-capitalize">{{ data.rental_status }}</span>
                </template>
              </Column>
              <Column :header="$t('asset.pool')" field="asset_pool"></Column>
              <Column :header="$t('asset.tag')" field="tag_name">
                <template #body="{ data }">
                  <div class="d-flex align-items-center gap-2" style="line-height: 1rem">
                    <Tag :style="{ background: 'var(--secondary-color)' }" v-for="(item, index) in data.tag_id?.split(',')">
                      <span class="text-base">{{ tagGetLabel(item) }}</span>
                    </Tag>
                  </div>
                </template>
              </Column>

              <template #header-right>
                <div class="d-flex gap-2">
                  <Button severity="secondary" outlined size="small" :label="$t('asset.add.tag')" @click="onAddTag" />
                  <Button severity="secondary" outlined size="small" :label="$t('asset.add.pool')" @click="onAddPool" />
                  <Button
                    severity="secondary"
                    size="small"
                    icon="pi pi-file-excel"
                    :label="$t('general.download_report')"
                    @click="onDownloadReport()"
                  />
                </div>
              </template>
            </MyDataTable>
          </template>
        </Card>
      </div>
    </div>
  </NHealthPage>

  <Dialog
    v-model:visible="addPoolModal.display"
    :modal="true"
    :draggable="false"
    :style="{ width: `${device.isMobile.value ? '95vw' : '15vw'}`, 'margin-top': '80px' }"
    position="topright"
    content-style="padding: .754rem;"
  >
    <template #header>
      <div>
        <span>กำหนดเครื่องมือส่วนกลางให้ยืม</span>
      </div>
    </template>
    <template #default>
      <div class="d-flex align-items-start gap-2 flex-column justify-items-start">
        <div class="d-flex align-items-center gap-3">
          <RadioButton v-model="assetPoolValue.asset_pool" inputId="pool-active" value="Y" />
          <label for="pool-active" class="ml-2">Active</label>
        </div>
        <div class="d-flex align-items-center gap-3">
          <RadioButton v-model="assetPoolValue.asset_pool" inputId="pool-inactive" value="N" />
          <label for="pool-inactive" class="ml-2">Inactive</label>
        </div>
      </div>
    </template>
    <template #footer>
      <Button
        :label="$t('general.yes')"
        icon="pi pi-check"
        @click="onSaveAddPool"
        autofocus
        :disabled="!assetPoolValue.asset_pool"
        severity="primary"
      />
      <Button :label="$t('general.not')" icon="pi pi-times" @click="addPoolModal.display = false" severity="secondary" />
    </template>
  </Dialog>

  <Dialog
    v-model:visible="addTagModal.display"
    :modal="true"
    :draggable="false"
    :closable="false"
    :style="{ width: `${device.isMobile.value ? '95vw' : '20vw'}`, 'margin-top': '80px' }"
    position="topright"
    content-style="padding: .754rem;"
    id="nHealth-box-tags"
    @hide="onHideList"
  >
    <template #header>
      <div class="w-100 d-flex">
        <div class="heder-left w-50 d-flex justify-content-start align-items-center">
          <span class="h5 m-0 fw-bold">Tag as :</span>
        </div>
        <div class="heder-right w-50 d-flex justify-content-end align-items-center gap-2">
          <Button :label="$t('general.apply')" severity="primary" size="small" @click="onApplyTag" />
          <Button :label="$t('general.close')" severity="secondary" size="small" @click="addTagModal.display = false" />
        </div>
      </div>
    </template>
    <template #default>
      <div class="d-flex align-items-start gap-2 flex-column justify-items-start">
        <Listbox
          :options="tagsOption"
          :multiple="true"
          :metaKeySelection="true"
          :autoOptionFocus="false"
          optionValue="code"
          dataKey="code"
          optionLabel="name"
          listStyle="max-height:calc(100vh - 20rem)"
          class="w-100 ls-boxx"
          filter
          @filter="onListFilter"
        >
          <template #footer>
            <dev class="w-100 d-flex flex-column align-items-center align-items-center gap-3 text-center">
              <span v-if="!!textListFilter" @click="onTagCreateNew(textListFilter)" class="text-link">"{{ textListFilter }}" (Create New)</span>
            </dev>
          </template>
          <template #option="{ option, index }">
            <dev class="d-flex align-items-center gap-3">
              <Checkbox
                v-model="assetTagsValue.tags"
                :inputId="`tag--${option.code}`"
                :name="`tag--${option.code}`"
                :value="{ tag_id: option.code, tag_name: option.name }"
              />
              <label :for="`tag--${option.code}`" class="flex-grow-1">{{ option.name }}</label>
            </dev>
            <!-- <span v-if="!!textListFilter">"{{ textListFilter }}"</span> -->
          </template>
        </Listbox>
      </div>
    </template>
    <template #footer style="box-shadow: none; border: none !important">
      <div class="w-100 d-flex">
        <!-- <div class="w-50 d-flex "> -->
        <div class="d-flex flex-column gap-2">
          <Button
            class="b-link text-primary"
            :label="$t('general.create_new')"
            @click="onTagCreateNew(null)"
            link
            outlined
            icon="pi pi-plus-circle"
          />
          <Button class="b-link text-primary" :label="$t('general.manage_tag')" @click.prevent="onTagManage" link outlined icon="pi pi-cog" />
        </div>
        <!-- </div>
            <div class="w-50 d-flex "> 
            </div> -->
      </div>
    </template>
  </Dialog>

  <Dialog
    v-model:visible="createTagModal.display"
    :modal="true"
    :draggable="false"
    :style="{ width: `${device.isMobile.value ? '95vw' : '20vw'}`, 'margin-top': '80px' }"
    position="topright"
    content-style="padding: .754rem;"
    @show="onShowAdd"
    @hide="onHideAdd"
  >
    <template #header>
      <div>
        <span>{{ $t("asset.create.tag") }}</span>
      </div>
    </template>
    <template #default>
      <div class="d-flex align-items-start gap-2 flex-column justify-items-start">
        <FormField :label="$t('asset.new.tag')" path="tag_name" :vee-validate="v$">
          <InputText v-model="tagsValue.tag_name" :placeholder="`${$t('general.input')} ${$t('asset.new.tag')}`" />
        </FormField>
      </div>
    </template>
    <template #footer>
      <Button :label="$t('general.save')" icon="pi pi-check" @click.prevent="onClickSaveNewTag" severity="primary" />
      <Button :label="$t('general.cancel')" icon="pi pi-times" @click="createTagModal.display = false" severity="secondary" />
    </template>
  </Dialog>

  <Dialog
    v-model:visible="manageTagModal.display"
    :modal="true"
    :draggable="false"
    :style="{ width: `${device.isMobile.value ? '95vw' : '20vw'}`, 'margin-top': '80px' }"
    id="nHealt-asset-tag"
    position="topright"
    content-style="padding: .754rem;"
    @show="onShowAdd"
    @hide="onHideAdd"
  >
    <template #header>
      <div>
        <span> {{ $t("asset.mange.tag") }}</span>
      </div>
    </template>
    <template #default>
      <div class="d-flex align-items-center gap-2 flex-wrap">
        <Tag :style="{ background: 'var(--secondary-color)' }" v-for="(item, index) in tagsOption">
          <div class="d-flex align-items-center flex-nowrap gap-2">
            <span class="text-nowrap" style="line-height: 1.4rem">{{ item.name }}</span>
            <i class="pi pi-times text-xs text-click" @click.prevent="onDeleteTag($event, item, index)"></i>
          </div>
        </Tag>
      </div>
    </template>
  </Dialog>
  <!-- <ConfirmPopup></ConfirmPopup> -->
  <ConfirmPopup group="demo">
    <template #message="slotProps">
      <div class="d-flex p-4 align-items-center gap-2">
        <i :class="slotProps.message.icon" style="font-size: 1.2rem"></i>
        <p class="pl-2 m-0">{{ slotProps.message.message }}</p>
      </div>
    </template>
  </ConfirmPopup>
</template>
<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import FormSearch from "@/components/content/FormSearch.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useAssetService } from "@/services/asset.service";
import { GetAssetPoolAndTagListReq, GetAssetPoolAndTagListRes, AssetPoolRequest, AssetTagsRequest, TagRequest } from "@/services/model/asset.model";
import { Option } from "@/services/model/common.model";
import { useStateDataTable } from "@/stores/datatable.store";
import { useNotification } from "@/stores/notification.store";
import { encode } from "js-base64";
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useDataOptionService } from "@/services/data-options.service";
import { useDevice } from "@/stores/device.store";
import { toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required, helpers } from "@vuelidate/validators";
import { ListboxFilterEvent } from "primevue/listbox";
import { useConfirm } from "primevue/useconfirm";
import ConfirmPopup from "primevue/confirmpopup";

const toast = toastMsg();
const confirm = useConfirm();
const notification = useNotification();
const assetService = useAssetService();
const router = useRouter();
const brandService = useBrandService();
const modelService = useModelService();
const optionService = useDataOptionService();
const device = useDevice();

const assetTypeOptions = ref<Option[]>([]);
const categoryOptions = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const tagsOption = ref<Option[]>([]);

const assetPoolStatus = ref([
  { key: "Y", label: "Active" },
  { key: "N", label: "Inactive" },
]);

const addPoolModal = ref({ display: false, data: null });
const addTagModal = ref({ display: false, data: null });
const createTagModal = ref({ display: false, data: null });
const manageTagModal = ref({ display: false, data: null });

const textListFilter = ref<string | null>(null);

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
const stateDt = useStateDataTable("asset-pool-and-tag");

const criteriaValue = ref<GetAssetPoolAndTagListReq>({});
const assetPoolValue = ref<AssetPoolRequest>({});
const assetTagsValue = ref<AssetTagsRequest>({});
const tagsValue = ref<TagRequest>({});

const assetPoolTagResponse = ref<GetAssetPoolAndTagListRes[]>([]);

const formRules = computed<ValidationArgs>(() => ({
  tag_name: {
    required,
    valid: helpers.withMessage("There is already this tag name.", function (value: any) {
      const existsTag = tagsOption.value.find((f) => f.name == value);

      return !existsTag || !value;
    }),
  },
}));

const v$ = useVuelidate(formRules, tagsValue, { $autoDirty: true, $lazy: true });
const tagGetLabel = (id: any) => tagsOption.value.find((f) => f.code == id)?.name;

async function onLoad() {
  try {
    const [assetTypeRes, categoryRes, brandOptionRes, modelOptionRes, tagsOptionRes] = await Promise.all([
      assetService.getAssetTypeOption(),
      assetService.getAssetCategoryOption(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
      optionService.getTags(),
    ]);

    assetTypeOptions.value = assetTypeRes.data.data;
    categoryOptions.value = categoryRes.data.data;
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
    tagsOption.value = tagsOptionRes.data.data;

    if (!!stateDt.criteria?.value) {
      criteriaValue.value = stateDt.criteria?.value;
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onSearch(criteria: any) {
  const response = await assetService.getPoolAndTagList({ ...criteria, ...criteriaValue.value });
  stateDt!.updateLastSearch(criteria, criteriaValue.value);

  assetPoolTagResponse.value = JSON.parse(JSON.stringify(response.data.data));

  /** code for disable checkbox inside table
    const {
      data: { data },
    } = response;
    let ckActive = data.map((m) => ({ ...m, select_disabled: m.asset_status != "active" }));
    response.data.data = ckActive;
  */

  return response.data;
}

async function onClear() {
  criteriaValue.value = {};

  await dataTableRef.value?.search(stateDt.pagination?.value, true);
}

async function onAddTag() {
  let rowSelect = dataTableRef.value?.getSelectedRowId();
  if (rowSelect.length > 0) {
    const [tagsOptionRes, tagsAssetItemRes] = await Promise.all([optionService.getTags(), assetService.getTagAssetItems(rowSelect)]);

    tagsOption.value = tagsOptionRes.data.data;
    assetTagsValue.value.asset_items_uuid = rowSelect;
    assetTagsValue.value.tags = tagsAssetItemRes.data.data;

    addTagModal.value.display = true;
  } else {
    toast.warning("Please select asset");
  }

  // console.log(rowSelect);
}

async function onApplyTag() {
  try {
    await assetService.updateTagAssetItems(assetTagsValue.value);

    await dataTableRef.value?.search(stateDt.pagination?.value, false);

    toast.success("Save complete");
    addTagModal.value.display = false;
  } catch (err: any) {
    const { message } = err.response.data;
    //console.log(message);
    toast.error("Error request");
  }
}

function onAddPool() {
  let rowSelect = dataTableRef.value?.getSelectedRowId();
  if (rowSelect.length > 0) {
    let pool = [...new Set(assetPoolTagResponse.value.filter((f) => rowSelect.includes(f.asset_uuid)).map((m) => m.asset_pool))];
    //console.log(pool);
    addPoolModal.value.display = true;
    assetPoolValue.value.asset_pool = pool.length == 1 ? assetPoolStatus.value.find((f) => f.label == pool[0])?.key : null;
    assetPoolValue.value.asset_items_uuid = rowSelect;
  } else {
    toast.warning("Please select asset");
  }

  // console.log(rowSelect);
}

async function onSaveAddPool() {
  try {
    await assetService.updatePool(assetPoolValue.value);

    toast.success("Save complete");

    await dataTableRef.value?.search(stateDt.pagination?.value, false);
    addPoolModal.value.display = false;
  } catch (err: any) {
    const { message } = err.response.data;
    // console.log(message);
    toast.error(message || "Error request");
  }

  // console.log(rowSelect);
}

// function addDeliveryAddressClose() {
//     this.addDeliveryAddressModal.display = false;
// }
// function addDeliveryAddressSave(e) {
//   await this.searchDeliveryAddress();
//   this.addDeliveryAddressModal.display = false;
// }

async function onHideList() {
  document.body.style.overflow = "";
  textListFilter.value = null;
  await dataTableRef.value?.search(stateDt.pagination?.value, false);
}

function onShowAdd() {
  document.body.style.overflow = "hidden";
}

function onHideAdd() {
  v$.value.$reset();
  addTagModal.value.display = true;
  document.body.style.overflow = "hidden";
}

function onListFilter(e: ListboxFilterEvent) {
  const checkFilter = tagsOption.value.find((f) => f.name == e.value);
  textListFilter.value = !checkFilter ? e.value : null;
}

async function onTagCreateNew(str: string | null) {
  if (!!str) tagsValue.value.tag_name = str;
  addTagModal.value.display = false;
  createTagModal.value.display = true;
}

async function onClickSaveNewTag() {
  const valid = await v$.value.$validate();
  if (valid) {
    try {
      const { tag_id, tag_name } = (await assetService.createTag(tagsValue.value)).data.data;

      tagsOption.value = [...tagsOption.value, { code: String(tag_id), name: String(tag_name) }];
      toast.success("Save Success");

      createTagModal.value.display = false;
      addTagModal.value.display = true;
      tagsValue.value.tag_name = null;
    } catch (err) {
      toast.error("Create tag failed.");
    }
  } else {
    toast.warning("Please fill the data remaining");
  }
}

function onTagManage() {
  addTagModal.value.display = false;
  manageTagModal.value.display = true;
}

async function onDeleteTag(event: any, row: Option, index: number) {
  confirm.require({
    target: event.currentTarget,
    group: "demo",
    message: "Do you want to delete this tag?",
    icon: "pi pi-info-circle",
    accept: async () => {
      try {
        await assetService.deleteTag({ id: Number(row.code) });
        dataTableRef.value?.search(stateDt.pagination?.value, false);

        let tagChooseIndex = assetTagsValue.value.tags?.findIndex((f) => f.tag_id == row.code);
        if ((tagChooseIndex as number) > -1) assetTagsValue.value.tags?.splice(tagChooseIndex as number, 1);

        tagsOption.value.splice(index, 1);
        toast.success("Delete complete");
      } catch (err) {
        toast.error("Delete tag failed.");
      }
    },
    reject: () => {
      //toast.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
    },
  });
}
async function onDownloadReport() {
  void assetService.downloadReportAssetPoolTag(criteriaValue.value);
}
</script>

<style lang="scss">
#nHealth-box-tags {
  .p-dialog-footer {
    padding: 0.8rem !important;
    box-shadow: none !important;
    border-top: 0px #e2e2e2 solid !important;
  }
}

.ls-boxx {
  &.p-focus {
    border: 0px solid #ced4da !important;
    box-shadow: none !important;
  }
  li.p-listbox-item.p-focus {
    color: #495057;
    background: none !important;
    border: 0px solid #ced4da !important;
  }
  &.p-listbox {
    background: #ffffff;
    color: #495057;
    border: 0px solid #ced4da !important;
    border-radius: 6px;
    transition: background-color 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;

    .p-listbox-header {
      padding: 0.25rem 1.25rem;
      border-bottom: 1px solid #dee2e6;
      color: #343a40;
      background: #ffffff;
      margin: 0;
      border-top-right-radius: 0px;
      border-top-left-radius: 0px;
      .p-inputtext {
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: #495057;
        background: #ffffff;
        padding: 0.25rem 0.75rem;
        border: 0px solid #ced4da;
        transition: background-color 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
        appearance: none;
        border-radius: 0px;
        height: 1.3rem;
      }
    }
  }
}
.b-link.p-button.p-button-outlined:enabled:hover {
  background: rgba(255, 255, 255, 0) !important;
  color: var(--primary-color) !important;
  border: 0px solid !important;
}

.text-link,
.text-click {
  cursor: pointer;
  color: var(--bs-link-color);
  font-weight: 500;
}
.text-link:hover {
  color: var(--bs-link-hover-color);
  font-weight: 600;
  text-decoration: underline;
}

.text-click {
  color: #fff;
}
</style>
