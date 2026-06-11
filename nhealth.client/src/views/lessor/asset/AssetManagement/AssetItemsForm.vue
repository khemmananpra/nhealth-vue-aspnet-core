<template>
  <NHealthPage :title="`${capitalize(mode)}`" :on-load="onLoad">
    <!-- top button -->
    <div class="row">
      <div class="col d-flex justify-content-end gap-3">
        <Button :label="$t('general.save')" @click.prevent="onClickSave" v-if="mode !== 'view'" />
        <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="onClickBack" />
      </div>
    </div>
    <Accordion multiple :active-index="activeTabIndex" @tab-open="handleAccorOpen" @tab-close="handleAccorClose">
      <!-- asset -->
      <AccordionTab :header="`${$t('asset.add.head.asset')}`">
        <div class="container-xl container-fluid">
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.item_no')" path="item_no" class="fw-bold">
                <InputText
                  v-model="formValue.item_no"
                  :placeholder="isView ? '' : `Auto`"
                  :readonly="true"
                  style="background-color: #f1f1f1; border: 1px solid #ced4da; color: #666666; opacity: 0.8 !important"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.code')" path="code" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.code"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.code')}`"
                  :disabled="isView || mode !== 'create'"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.brand')" path="brand_id" :vee-validate="v$" class="fw-bold">
                <Dropdown
                  v-model="formValue.brand_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="brandOption"
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.brand')}`"
                  :disabled="isView"
                  :showClear="!isView"
                  :filter="true"
                  style="height: 40px;"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.model')" path="model_id" class="fw-bold" v-bind="!!formValue.brand_id ? { 'vee-validate' : v$ } : {}" >
                <Dropdown
                  v-model="formValue.model_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="modelOptionWrap"
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.model')}`"
                  :disabled="isView || !formValue.brand_id"
                  :filter="true"
                  v-bind="{ 'show-clear' : !isView }"
                  style="height: 40px;"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.asset_type')" path="asset_type_id" :vee-validate="v$" class="fw-bold">
                <Dropdown
                  v-model="formValue.asset_type_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="assetTypeOption"
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.asset_type')}`"
                  :disabled="isView"
                  :showClear="!isView"
                  :filter="true"
                  reset-filter-on-hide
                  style="height: 40px;"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.category')" path="category_id" class="fw-bold" v-bind="!!formValue.asset_type_id ? { 'vee-validate' : v$ } : {}">
                <Dropdown
                  v-model="formValue.category_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="categoryOptionWrap"
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.category')}`"
                  :disabled="isView || !formValue.asset_type_id"
                  :showClear="!isView"
                  :filter="true"
                  reset-filter-on-hide
                  style="height: 40px;"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.borrow_status')" path="borrow_status" :vee-validate="v$" class="fw-bold">
                <InputText :value="capitalize(formValue.borrow_status || '')" :disabled="true" />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.risk_level')" path="risk_level" class="fw-bold">
                <InputText :value="riskLevel" :disabled="true" />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.status')" path="asset_status" :vee-validate="v$" class="fw-bold">
                <Dropdown
                  v-model="formValue.asset_status"
                  optionLabel="name"
                  optionValue="code"
                  :options="assetStatusOption"
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.status')}`"
                  :disabled="isStatusAvaliable || isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.sku')" path="sku" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.sku"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.sku')}`"
                  :disabled="isView || isMapProduct"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.asset_name')" path="asset_name" class="fw-bold">
                <InputText
                  v-model="formValue.asset_name"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.asset_name')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.asset_status_internal')" path="asset_status_internal_id" class="fw-bold">
                <Dropdown
                  v-model="formValue.asset_status_internal_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="assetInternalStatusOptionWrap"
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.asset_status_internal')}`"
                  :disabled="isView || !formValue.asset_status"
                  :showClear="!isView"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.serial_number')" path="serial_number" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.serial_no"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.serial_number')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.asset_id')" path="asset_id" class="fw-bold">
                <InputText
                  v-model="formValue.asset_id"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.asset_id')}`"
                  :disabled="isView"
                  :maxlength="50"
                />
              </FormField>
              <span>
                <div
                  style="text-align: right"
                  v-text="formValue.asset_id?.length == undefined || null ? 0 + '/ 50' : formValue.asset_id?.length + '/ 50'"
                ></div>
              </span>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <label class="fw-bold">{{ $t("asset.image") }}</label>
              <br />
              <p class="text-danger mt-3" v-if="!srcDefault">{{ $t("asset.image.please_upload") }}</p>
              <img class="w-100 product-image" :src="srcDefault" v-else />
            </div>
          </div>
        </div>
      </AccordionTab>

      <!-- brand and model -->
      <!-- <AccordionTab :header="`${$t('asset.add.head.brand_and_model')} - Optional`">
        <div class="container-xl container-fluid"></div>
      </AccordionTab> -->

      <!-- warranty info -->
      <!-- <AccordionTab :header="`${$t('asset.add.head.warranty_info')} - Optional`">
        <div class="container-xl container-fluid"></div>
      </AccordionTab> -->

      <!-- location -->
      <AccordionTab :header="`${$t('asset.add.head.location')}`">
        <div class="container-xl container-fluid">
          <div class="row">
            <!--            <div class="col-12 col-md-6">-->
            <!--              <FormField :label="$t('asset.hospital')">-->
            <!--                <InputText v-model="formValue.hospital_name" :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.hospital')}`" :disabled="isView" />-->
            <!--              </FormField>-->
            <!--            </div>-->
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.business')" path="bu_id" :vee-validate="v$" class="fw-bold">
                <Dropdown
                  v-model="formValue.bu_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="businessUnitOption"
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.business')}`"
                  :disabled="isView"
                  :showClear="!isView"
                  style="height: 40px;"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.department')" path="department_id" :vee-validate="v$" class="fw-bold">
                <Dropdown
                  v-model="formValue.department_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="departmentOption"
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.department')}`"
                  :disabled="isView"
                  :showClear="!isView"
                  style="height: 40px;"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.sub_department')" path="sub_department_id" :vee-validate="v$" class="fw-bold">
                <Dropdown
                  v-model="formValue.sub_department_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="subDepartmentOptionWrap"
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.sub_department')}`"
                  :disabled="isView"
                  :showClear="!isView"
                  style="height: 40px;"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.building')" path="building_id" :vee-validate="v$" class="fw-bold">
                <Dropdown
                  v-model="formValue.building_id"
                  optionLabel="name"
                  optionValue="code"
                  :options="buildingOption"
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.building')}`"
                  :disabled="isView"
                  :showClear="!isView"
                  style="height: 40px;"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.floor')" path="floor" :vee-validate="v$" class="fw-bold">
                <InputText v-model="formValue.floor" :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.floor')}`" :disabled="isView" />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.room')" path="floor" :vee-validate="v$" class="fw-bold">
                <InputText v-model="formValue.room" :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.room')}`" :disabled="isView" />
              </FormField>
            </div>
          </div>
          <Divider></Divider>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.reserve_department')" class="fw-bold">
                <InputText v-model="formValue.reserve_department" :placeholder="isView ? '' : `-`" disabled />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.reserve_sub_department')" class="fw-bold">
                <InputText v-model="formValue.reserve_sub_department" :placeholder="isView ? '' : `-`" disabled />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.reserve_building')" class="fw-bold">
                <InputText v-model="formValue.reserve_building" :placeholder="isView ? '' : `-`" disabled />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.reserve_floor')" class="fw-bold">
                <InputText v-model="formValue.reserve_floor" :placeholder="isView ? '' : `-`" disabled />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.reserve_room')" class="fw-bold">
                <InputText v-model="formValue.reserve_room" :placeholder="isView ? '' : `-`" disabled />
              </FormField>
            </div>
          </div>
        </div>
      </AccordionTab>

      <!-- pm cal -->
      <AccordionTab :header="`${$t('asset.add.head.pm_cal')} - ${$t('asset.add.head.optional')} `">
        <div class="container container-fluid">
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.pm_period_month')" path="pm_period" :vee-validate="v$" class="fw-bold">
                <InputNumber v-model="formValue.pm_period" :min="0" :max="99" :placeholder="isView ? '' : `Input PM Period`" :disabled="isView" />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="`${$t('asset.cal_period')} (Month)`" path="cal_period" :vee-validate="v$" class="fw-bold">
                <InputNumber
                  v-model="formValue.cal_period"
                  :min="0"
                  :max="99"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.cal_period')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <!-- </div> -->
            <!-- <div class="row"> -->
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.power_consumption')" path="power_consumption" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.power_consumption"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.power_consumption')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>

            <!-- </div> -->
            <!-- <div class="row"> -->
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.classification')" path="classification" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.classification"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.classification')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.estimated_use_life')" path="estimated_use_life" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.estimated_use_life"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.estimated_use_life')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <!-- </div> -->
            <!-- <div class="row"></div> -->
            <!-- <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.pm_engineer_team')" path="pm_engineer_team" :vee-validate="v$">
                <InputText
                  v-model="formValue.pm_engineer_team"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.pm_engineer_team')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.cal_engineer_team')" path="cal_engineer_team" :vee-validate="v$">
                <InputText
                  v-model="formValue.cal_engineer_team"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.cal_engineer_team')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
          </div> -->
            <!-- <div class="row"> -->
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.vendor_pm')" path="vendor_pm" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.vendor_pm"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.vendor_pm')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.vendor_cal')" path="cal_engineer_team" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.vendor_cal"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.vendor_cal')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <!-- </div> -->
            <!-- <div class="row"> -->
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.last_pm_date')" path="last_pm_date" :vee-validate="v$" class="fw-bold">
                <Calendar
                  v-model="formValue.last_pm_date"
                  dateFormat="dd/mm/yy"
                  show-icon
                  :placeholder="isView ? '' : `Input Last PM Date`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.last_cal_date')" path="last_cal_date" :vee-validate="v$" class="fw-bold">
                <Calendar
                  v-model="formValue.last_cal_date"
                  dateFormat="dd/mm/yy"
                  show-icon
                  :placeholder="isView ? '' : `Input Last CAL Date`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.tor')" path="tor" :vee-validate="v$" class="fw-bold">
                <InputText v-model="formValue.tor" :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.tor')}`" :disabled="isView" />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.phone_no')" path="phone_no" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.phone_no"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.phone_no')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
          </div>
        </div>
      </AccordionTab>

      <!-- pm cal histroty -->
      <AccordionTab v-if="mode !== 'create'">
        <template #header>
          <div class="d-flex align-items-center w-100 position-relative">
            <span class="p-accordion-header-text">{{
              device.isMobile.value ? "PM & CAL History - Optional" : `${$t("asset.full_name_pm_cal_history")} - ${$t("asset.add.head.optional")}`
            }}</span>
            <Button
              severity="secondary"
              outlined
              :label="$t('asset.pm_request')"
              class="position-absolute end-0"
              @click="onPmCal"
              style="z-index: 5; width: 155px"
              v-if="isView && userStore.isPermission('portal_asset_management_pm_cal')"
            />
          </div>
        </template>
        <div class="container container-fluid">
          <div class="row">
            <div class="col-12 col-md-12">
              <AssetItemsTablePmCal ref="pmRef" :asset-uuid="routeParam?.id || ''" title="Preventive Maintenance" plan-action="pm" />
            </div>
            <Divider />
            <div class="col-12 col-md-12">
              <AssetItemsTablePmCal ref="calRef" :asset-uuid="routeParam?.id || ''" title="Calibration Maintenance" plan-action="cal" />
            </div>
          </div>
        </div>
      </AccordionTab>

      <!-- reapir histroty -->
      <AccordionTab v-if="mode !== 'create'">
        <template #header>
          <div class="d-flex align-items-center w-100 position-relative">
            <span class="p-accordion-header-text">{{ $t("asset.repair_history") }} - {{ $t("asset.add.head.optional") }}</span>
            <Button
              severity="secondary"
              outlined
              :label="$t('asset.repair_request')"
              class="position-absolute end-0"
              @click="onRepair"
              style="z-index: 5; width: 155px"
              v-if="isView && userStore.isPermission('portal_asset_management_repair')"
            />
          </div>
        </template>
        <div class="container container-fluid">
          <div class="row">
            <div class="col-12 col-md-12">
              <AssetItemsRepairHistory ref="repairHisRef" :asset-uuid="routeParam?.id || ''" @on:save="handleRepairSaveRecord" />
            </div>
          </div>
        </div>
      </AccordionTab>

      <!-- purchase info -->
      <AccordionTab :header="`${$t('asset.add.head.purchase_info')} - ${$t('asset.add.head.optional')}`">
        <div class="container container-fluid">
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.purchase_date')" path="purchase_date" :vee-validate="v$" class="fw-bold">
                <Calendar
                  v-model="formValue.purchase_date"
                  dateFormat="dd/mm/yy"
                  show-icon
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.purchase_date')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.price')" path="price" :vee-validate="v$" class="fw-bold">
                <InputNumber
                  v-model="formValue.price"
                  mode="decimal"
                  :min="0"
                  :max="9999999999"
                  :minFractionDigits="2"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.price')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.receive_date')" path="receive_date" :vee-validate="v$" class="fw-bold">
                <Calendar
                  v-model="formValue.receive_date"
                  dateFormat="dd/mm/yy"
                  show-icon
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.receive_date')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.registeration_date')" path="registeration_date" :vee-validate="v$" class="fw-bold">
                <Calendar
                  v-model="formValue.registeration_date"
                  dateFormat="dd/mm/yy"
                  show-icon
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.registeration_date')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.supplier')" path="supplier" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.supplier"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.supplier')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.ownership')" path="ownership" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.ownership"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.ownership')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.po_no')" path="po_no" :vee-validate="v$" class="fw-bold">
                <InputText v-model="formValue.po_no" :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.po_no')}`" :disabled="isView" />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.contract_no')" path="contract_no" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.contract_no"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.contract_no')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.invoice_no')" path="invoice_no" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.invoice_no"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.invoice_no')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.document_no')" path="contract_no" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.document_no"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.document_no')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.manufacturing_country')" path="invoice_no" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.manufacturing_country"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.manufacturing_country')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.warranty_period_month')" path="warranty_period" :vee-validate="v$" class="fw-bold">
                <InputNumber
                  v-model="formValue.warranty_period"
                  :min="0"
                  :max="999"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.warranty_period')}`"
                  :disabled="isView"
                  suffix=" Month"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.warranty_start_date')" path="warranty_start_date" :vee-validate="v$" class="fw-bold">
                <Calendar
                  v-model="formValue.warranty_start_date"
                  dateFormat="dd/mm/yy"
                  show-icon
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.warranty_start_date')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.warranty_end_date')" path="warranty_end_date" :vee-validate="v$" class="fw-bold">
                <Calendar
                  v-model="formValue.warranty_end_date"
                  dateFormat="dd/mm/yy"
                  show-icon
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.warranty_end_date')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
          </div>
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.warranty_pm')" path="warranty_pm" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.warranty_pm"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.warranty_pm')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.warranty_cal')" path="warranty_cal" :vee-validate="v$" class="fw-bold">
                <InputText
                  v-model="formValue.warranty_cal"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.warranty_pm')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
          </div>
        </div>
      </AccordionTab>

      <!-- Utilization Information -->
      <!-- <AccordionTab :header="`${$t('asset.add.head.utilization')} - Optional`">
        <div class="container container-fluid">
          <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.demo_start_date')" class="fw-bold">
                <Calendar
                  v-model="formValue.demo_start_date"
                  dateFormat="dd/mm/yy"
                  show-icon
                  :maxDate="formValue.demo_end_date || undefined"
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.demo_start_date')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.demo_end_date')" class="fw-bold">
                <Calendar
                  v-model="formValue.demo_end_date"
                  dateFormat="dd/mm/yy"
                  show-icon
                  :minDate="formValue.demo_start_date || undefined"
                  :placeholder="isView ? '' : `${$t('general.choose')} ${$t('asset.demo_end_date')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.revenue_per_month')" class="fw-bold">
                <InputNumber
                  v-model="formValue.revenue_per_month"
                  mode="decimal"
                  :min="0"
                  :max="9999999999"
                  :minFractionDigits="2"
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.revenue_per_month')}`"
                  :disabled="isView"
                  suffix=" ฿"
                />
              </FormField>
            </div>
          </div>
        </div>
      </AccordionTab> -->

      <!-- approve info -->
      <AccordionTab :header="`${$t('asset.add.head.remark')} - Optional`">
        <div class="container container-fluid">
          <div class="row">
            <div class="col-12">
              <FormField :label="$t('asset.remark')" path="remark" :vee-validate="v$" class="fw-bold">
                <Textarea
                  v-model="formValue.remark"
                  :rows="5"
                  auto-resize
                  :placeholder="isView ? '' : `${$t('general.input')} ${$t('asset.remark')}`"
                  :disabled="isView"
                />
              </FormField>
            </div>
          </div>
          <!-- <div class="row">
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.enter_by')" class="fw-bold">
                <InputText v-model="username" disabled />
              </FormField>
            </div>
            <div class="col-12 col-md-6">
              <FormField :label="$t('asset.approve')" class="fw-bold">
                <InputText v-model="username" disabled />
              </FormField>
            </div> -->
          <!-- </div> -->
        </div>
      </AccordionTab>

      <!-- 2 upload image -->
      <AccordionTab :header="`${$t('general.upload_image')}`">
        <div class="row">
          <div class="col">
            <MyFileUpload
              ref="fileUploadImageRef"
              file-type="image"
              :initial-files="mainFileUpload"
              :upload-function="onUploadImage"
              :download-function="assetService.downloadAssetImage"
              :multiple="true"
              :view-only="isView"
              :setDefaultMode="true"
              @on:select="onRowSelect"
              @on:file-update="onFileUpdate"
            >
            </MyFileUpload>
          </div>
        </div>
      </AccordionTab>

    </Accordion>

    <!-- bottom button -->
    <div class="row">
      <div class="col d-flex justify-content-end gap-3">
        <Button :label="$t('general.save')" @click.prevent="onClickSave" v-if="mode !== 'view'" />
        <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="onClickBack" />
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import AssetItemsPmCalHistory from "./AssetItemsPmCalHistory.vue";
import AssetItemsRepairHistory from "./AssetItemsRepairHistory.vue"; 
import AssetItemsTablePmCal from "./AssetItemsTablePmCal.vue";

import { assetStatusOption, riskLevelOption } from "@/model/option.static";
import { useAssetService } from "@/services/asset.service";
import { useBrandService } from "@/services/brands.service";
import { useModelService } from "@/services/model.service";
import { useBuildingService } from "@/services/building.service";
import { useBusinessUnitService } from "@/services/business-unit.service";
import { useDepartmentService } from "@/services/department.service";
import { useSubDepartmentService } from "@/services/sub-department.service";
import { useAssetStatusInternalService } from "@/services/asset-status-internal.service";
import { AssetItem, GetAssetListRes } from "@/services/model/asset.model";
import { Option, FileUploadImageResItem } from "@/services/model/common.model";
import { useNotification } from "@/stores/notification.store";
import { useUserStore } from "@/stores/user.store";
import { toastMsg } from "@/utils";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { decode } from "js-base64";
import { capitalize, computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { FileItem } from "@/components/content/interface";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import { useDevice } from "@/stores/device.store"; 
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();
const notification = useNotification();
const assetService = useAssetService();
const brandService = useBrandService();
const modelService = useModelService();
const departmentService = useDepartmentService();
const subDepartmentService = useSubDepartmentService();
const buildingService = useBuildingService();
const businessUnitService = useBusinessUnitService();
const assetStatusInternalService = useAssetStatusInternalService();
const device = useDevice();
const toast = toastMsg();

const routeParam = ref<(GetAssetListRes & { id?: string }) | null>(null);
const pmCalHisRef = ref<typeof AssetItemsPmCalHistory | null>(null);
const repairHisRef = ref<typeof AssetItemsRepairHistory | null>(null);
const pmRef = ref<typeof AssetItemsTablePmCal | null>(null);
const calRef = ref<typeof AssetItemsTablePmCal | null>(null);

const mode = ref<string>(route.params.mode as string);
const isView = ref(mode.value === "view");
const activeTabIndex = ref([0, 1]);
const username = ref(userStore.username);
const isMapProduct = ref(false);
const isStatusAvaliable = ref(false);
const riskLevel = ref<string>();
const formValue = ref<AssetItem>({
  asset_status: "active",
});

const formRules = computed<ValidationArgs<AssetItem>>(() => ({
  asset_type_id: { required },
  category_id: { required },
  code: { required },
  asset_status: { required },
  sku: { required },
  brand_id: { required },
  model_id: { required },
  department_id: { required },
}));

const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true });

const assetTypeOption = ref<Option[]>([]);
const categoryOption = ref<Option[]>([]);
const brandOption = ref<Option[]>([]);
const modelOption = ref<Option[]>([]);
const businessUnitOption = ref<Option[]>([]);
const buildingOption = ref<Option[]>([]);
const departmentOption = ref<Option[]>([]);
const subDepartmentOption = ref<Option[]>([]);
const assetStatusInternalOption = ref<Option[]>([]);
const fileUploadImageRef = ref<typeof MyFileUpload | null>(null);
const mainFileUpload = ref<FileItem[]>([]);
const srcDefault = ref<string>();

const accorOpen = ref<boolean>(false);

async function onLoad() {
  try {
    if (route.params.param) {
      const param = route.params.param as string;
      routeParam.value = JSON.parse(decode(param));
    }

    if (mode.value !== "create") {
      const response = await assetService.getAssetItemById(routeParam.value!.id as string);
      riskLevel.value = response.data.data["risk_level"] ? response.data.data["risk_level"] : null;
      formValue.value = response.data.data;
      formValue.value.warranty_start_date = response.data.data.warranty_start_date ? new Date(response.data.data.warranty_start_date) : null;
      formValue.value.warranty_end_date = response.data.data.warranty_end_date ? new Date(response.data.data.warranty_end_date) : null;
      formValue.value.registeration_date = response.data.data.registeration_date ? new Date(response.data.data.registeration_date) : null;
      formValue.value.purchase_date = response.data.data.purchase_date ? new Date(response.data.data.purchase_date) : null;
      formValue.value.receive_date = response.data.data.receive_date ? new Date(response.data.data.receive_date) : null;
      formValue.value.demo_start_date = response.data.data.demo_start_date ? new Date(response.data.data.demo_start_date) : null;
      formValue.value.demo_end_date = response.data.data.demo_end_date ? new Date(response.data.data.demo_end_date) : null;
      formValue.value.last_pm_date = response.data.data.last_pm_date ? new Date(response.data.data.last_pm_date) : null;
      formValue.value.last_cal_date = response.data.data.last_cal_date ? new Date(response.data.data.last_cal_date) : null;

      const res = await assetService.isMapProduct(routeParam.value!.id as string);

      //check status Avaliable available
      if (formValue.value?.borrow_status && formValue.value?.borrow_status !== "available") {
        isStatusAvaliable.value = true;
      } else {
        isStatusAvaliable.value = false;
      }

      //check is mapproduct
      isMapProduct.value = res.data.data;
      // create file upload
      if (formValue.value.asset_images && formValue.value.asset_images.length > 0) {
        if (formValue.value.asset_images.length === 1) {
          for (const imgDef of formValue.value.asset_images) {
            srcDefault.value = await assetService.downloadAssetImage(imgDef.file_uuid!);
          }
        } else {
          for (const imdef of formValue.value.asset_images) {
            if (imdef.def_image === "y") {
              srcDefault.value = await assetService.downloadAssetImage(imdef.file_uuid!);
            }
          }
        }

        for (const image of formValue.value.asset_images) {
          mainFileUpload.value.push({
            result: {
              status: "default",
              file_result: [{ uuid: image.file_uuid, def_image: image.def_image,  result: true, file_name:image.file_name }],
            },
          });
        }
      }
    }

    const [
      assetTypeOptionRes,
      categoryOptionRes,
      brandOptionRes,
      modelOptionRes,
      departmentOptionRes,
      buildingOptionRes,
      businessUnitOptionRes,
      assetStatusInternalOptionRes,
      subDepartmentOptionRes,
    ] = await Promise.all([
      assetService.getAssetTypeOption(),
      assetService.getAssetCategoryOption(),
      brandService.getBrandOption(),
      modelService.getModelOption(),
      departmentService.getOption(),
      buildingService.getOption(),
      businessUnitService.getOption(),
      assetStatusInternalService.getOption(),
      subDepartmentService.getOption(),
    ]);

    assetTypeOption.value = assetTypeOptionRes.data.data;
    categoryOption.value = categoryOptionRes.data.data;
    brandOption.value = brandOptionRes.data.data;
    modelOption.value = modelOptionRes.data.data;
    departmentOption.value = departmentOptionRes.data.data;
    buildingOption.value = buildingOptionRes.data.data;
    businessUnitOption.value = businessUnitOptionRes.data.data;
    assetStatusInternalOption.value = assetStatusInternalOptionRes.data.data;
    subDepartmentOption.value = subDepartmentOptionRes.data.data;

    // assign model header

    if (mode.value === "create" && routeParam.value !== null) {
      const brandFilter = brandOption.value.filter((option) => option.name === routeParam.value!.brand_name_en);
      if (brandFilter.length === 1) {
        formValue.value.brand_id = parseInt(String(brandFilter[0].code!));
      }

      const modelFilter = modelOption.value.filter((option) => option.name === routeParam.value!.model_name);
      if (modelFilter.length === 1) {
        formValue.value.model_id = parseInt(String(modelFilter[0].code!));
      }

      const assetTypeFilter = assetTypeOption.value.filter((option) => option.name === routeParam.value!.asset_type_name_en);
      if (assetTypeFilter.length === 1) {
        formValue.value.asset_type_id = parseInt(String(assetTypeFilter[0].code!));
      }

      const categoryFilter = categoryOption.value.filter((option) => option.name === routeParam.value!.category_name_en);
      if (categoryFilter.length === 1) {
        formValue.value.category_id = parseInt(String(categoryFilter[0].code!));
      }

      const subDepartmentFilter = subDepartmentOption.value.filter((option) => option.name === routeParam.value!.sub_department_name);
      if (subDepartmentFilter.length === 1) {
        formValue.value.sub_department_id = parseInt(String(subDepartmentFilter[0].code!));
      }

      const assetInternalStatusFilter = assetStatusInternalOption.value.filter((option) => option.name === routeParam.value!.status_name);
      if (assetInternalStatusFilter.length === 1) {
        formValue.value.asset_status_internal_id = parseInt(String(assetInternalStatusFilter[0].code!));
      }
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

// const srcDefault = computed( () => {
//   const filters = fileUploadImageRef.value?.getFiles().find( (f:any) => {
//     if( !f.result.file_result ) return false;
//     const fileResult = f.result.file_result[0] as FileUploadImageResItem;
//     return fileResult?.def_image === 'y';
//   }); 
//   if( !!filters ){
//     console.log( filters, filters.original_file?.objectURL );
    
//     return filters.original_file?.objectURL
//   } else return "";
// });

const categoryOptionWrap = computed<Option[]>(() => {  
  const filters = categoryOption.value.filter((option) => option.key === formValue.value.asset_type_id);
  
  if (filters.length === 1) {
    const [ val ] = filters;
    formValue.value.category_id = !!val?.code ? Number(val?.code) : null;
    riskLevel.value = val?.risk_level;
  } else {
    const val = filters.find( f => f.code === formValue.value.category_id ); 
    formValue.value.category_id = !!val?.code ? Number(val?.code) : null;
    riskLevel.value = val?.risk_level;
  }

  return filters;
});

const modelOptionWrap = computed<Option[]>(() => {
  // console.log( formValue.value.model_id );
  const filters = modelOption.value.filter((option) => option.key === formValue.value.brand_id);
  
  if (filters.length === 1) {
    const [ val ] = filters;
    // console.log( val, filters );
    formValue.value.model_id = !!val?.code ? Number(val?.code) : null;
  } else {
    const val = filters.find( f => f.code === formValue.value.model_id );
    formValue.value.model_id = !!val?.code ? Number(val?.code) : null;
  }

  
  return filters;
});

const subDepartmentOptionWrap = computed(() => {
  const filters = subDepartmentOption.value.filter((option) => option.key === formValue.value.department_id);
  
  if (filters.length === 1) {
    const [ val ] = filters;
    formValue.value.sub_department_id = !!val?.code ? Number(val?.code) : null;
  } else {
    const val = filters.find( f => f.code === formValue.value.sub_department_id );
    formValue.value.sub_department_id = !!val?.code ? Number(val?.code) : null;
  }
  
  return filters;
});

const assetInternalStatusOptionWrap = computed(() => {
  const filters = assetStatusInternalOption.value.filter((option) => option.key === formValue.value.asset_status);
  // if (filters.length === 1) {
  //   formValue.value.asset_status_internal_id = parseInt(filters[0].code!);
  // }
  const val = filters.find( f => f.code === formValue.value.asset_status_internal_id );
  formValue.value.asset_status_internal_id = !!val?.code ? Number(val?.code) : null;
  return filters;
});

async function onClickSave() {
  
  // console.log( formValue.value );
  const valid = await v$.value.$validate();


  if (valid) {
    try {
      const result = await notification.confirm("Want to save it?");
      if (result.isConfirmed) {
        const imageUpdatedFiles: FileItem[] = fileUploadImageRef.value?.getFiles();
        const obj: object[] = [];
        for (let i = 0; i < imageUpdatedFiles.length; i++) {
          if (imageUpdatedFiles.length === 1) {
            obj.push({
              def_image: "y",
              file_uuid: imageUpdatedFiles[i].result.file_result![0].uuid,
            });
          } else {
            obj.push({
              def_image: imageUpdatedFiles[i].result.file_result![0].def_image,
              file_uuid: imageUpdatedFiles[i].result.file_result![0].uuid,
            });
          }
        }
        let hasUploadError = false;
        const fileUUIDs: string[] = [];
        for (const mainFile of fileUploadImageRef.value?.getFiles()) {
          if (mainFile.result && mainFile.result.file_result && mainFile.result.file_result.length > 0) {
            const fileResult = mainFile.result.file_result[0] as FileUploadImageResItem;

            hasUploadError = hasUploadError || mainFile.result.status === "error";
            if (fileResult.uuid) {
              fileUUIDs.push(fileResult.uuid);
            }
          }
        }

        formValue.value.asset_images = obj; // fileUUIDs.map((uuid) => ({ file_uuid: uuid }));
        if (mode.value === "create") {
          await assetService.create(formValue.value);
        } else {
          await assetService.update(formValue.value);
        }
        toast.success("Save complete");
        onClickBack();
      }
    } catch (err) {
      notification.error({ error: err });
    }
  } else {
    toast.warning("Please fill the data remaining");
  }
}

function onClickBack() {
  void router.back();
}

async function onUploadImage(file: File, index:any) {
  const response = await assetService.uploadAssetImage(file).then((res) => res.data.data) as any;
  // console.log( file, response )
  if( index === 0 ) { 
    const [ fileResponse ] = response?.file_result; 
    response.file_result = [{...fileResponse, def_image: 'y'}]; 
    srcDefault.value = await assetService.downloadAssetImage(fileResponse.uuid!);
  }
  return response;
}

function onRowSelect(e) {
  for (let i = 0; i < e.length; i++) {
    if (e[i].result.file_result[0].def_image === "y") {
      srcDefault.value = e[i].original_file.objectURL;
    }
  }
}

// function onAssetCategoryChange(e) {
//   const filters = categoryOptionWrap.value.filter((option) => option.code === e.value);
//   riskLevel.value = filters[0].risk_level;
// }
 
function handleAccorOpen(e:any) {
  const { index } = e;
  switch (index) {
    case 3:
      setTimeout(() => {
        // pmCalHisRef.value?.search();
        pmRef.value?.search();
        calRef.value?.search();
      }, 80);
      break;
    case 4:
      setTimeout(() => {
        repairHisRef.value?.search();
      }, 80);
      break;
    default:
      break;
  }
}

function handleAccorClose(e) {}

function onRepair() {
  // void router.push({ name: "lessor-asset-services-repair", query: { code: formValue.value.uuid }, params: { channel: "web" } });
  void router.push({name: "lessor-asset-repair-asset-form", params: { code: formValue.value.uuid }});
}

function handleRepairSaveRecord(res: any) {
  const { repair_status } = res;
  if (repair_status === "on_process") {
    formValue.value.asset_status = "inactive";
  } else {
    formValue.value.asset_status = "active";
  }

  formValue.value.asset_status_internal_id = null;
}

async function onFileUpdate(files: FileItem[]){ 
  const filters = files?.find( (f:any) => {
    if( !f.result.file_result ) return false;
    const fileResult = f.result.file_result[0] as FileUploadImageResItem;
    return fileResult?.def_image === 'y';
  }); 

  if( !filters && files.length > 0 ){
    const { original_file } = files[0] as any;
    // console.log( original_file?.objectURL, files[0]);
    if( !files[0]?.result?.file_result ) return;

    const [ file_result ] = files[0]?.result?.file_result;
    files[0].result.file_result = [{...file_result, def_image: 'y'}];

    
    srcDefault.value = original_file?.objectURL; //await assetService.downloadAssetImage(file_result.uuid!);
  } 
  
  if( !filters && files.length === 0){
    srcDefault.value = ""; 
  };

  // console.log( srcDefault.value || "ASdasdasdasd" )
}

function onPmCal() {
  void router.push({ name: "lessor-asset-services-pm-cal", query: { code: formValue.value.uuid }, params: { channel: "web" } });
}
</script>


