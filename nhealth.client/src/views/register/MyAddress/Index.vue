<template>
  <NHealthPage :title="$t('address.master')" :on-load="onLoad">
    <template v-for="(list, ind) in listValue" :key="fileIndex">
      <div class="row border-top py-3 align-items-start">
        <div class="col-12 col-md-9 py-2">
          <div class="row align-items-center">
            <label class="fw-bold col-sm-12 col-md-3 text-md-end text-start py-1">{{ $t("address.name") }}:</label>
            <div class="col-sm-12 col-md-9 text-start py-1">
              <div class="d-flex gap-3 align-items-center">
                <!-- <InputText value="ASDASDASDASDASDASDASDASDASd" placeholder="Input a username" style="width: unset; min-width: 75%;"/> -->
                <span>{{ list.address_name }}</span>
                <Tag
                  v-if="!!list.default_delivery_address"
                  class="fw-bold pt-1"
                  style="background-color: rgb(10 195 145); color: rgb(217 255 232); line-height: 0.9rem"
                >
                  Default
                </Tag>
                <Button
                  v-else
                  label="Set as Default"
                  link
                  style="box-shadow: none; font-size: 0.8rem; text-decoration: underline; color: var(--primary-color)"
                  @click="onSetDefault(list)"
                />
              </div>
            </div>
          </div>
          <div class="row align-items-center">
            <label class="fw-bold col-sm-12 col-md-3 text-md-end text-start py-1">{{ $t("address.contact_name") }}:</label>
            <div class="col-sm-12 col-md-9 text-start py-1">
              <div class="d-flex gap-3 align-items-center">
                <!-- <InputText value="ASDASDASDASDASDASDASDASDASd" placeholder="Input a username" style="width: unset; min-width: 75%;"/> -->
                <span>{{ list.contract_name }}</span>
              </div>
            </div>
          </div>
          <div class="row align-items-center">
            <label class="fw-bold col-sm-12 col-md-3 text-md-end text-start py-1">{{ $t("address.phone") }}:</label>
            <div class="col-sm-12 col-md-9 text-start py-1">
              <div class="d-flex gap-3 align-items-center">
                <!-- <InputText value="ASDASDASDASDASDASDASDASDASd" placeholder="Input a username" style="width: unset; min-width: 75%;"/> -->
                <span>{{ list.tel_no }}</span>
              </div>
            </div>
          </div>
          <div class="row align-items-start">
            <label class="fw-bold col-sm-12 col-md-3 text-md-end text-start py-1">{{ $t("address.master") }} :</label>
            <div class="col-sm-12 col-md-9 text-start py-1">
              <div class="d-flex gap-3 align-items-center">
                <!-- <InputText value="ASDASDASDASDASDASDASDASDASd" placeholder="Input a username" style="width: unset; min-width: 75%;"/> -->
                <span>{{ list.full_address }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="col-12 col-md-3 py-2">
          <div class="d-flex gap-3 justify-content-start justify-content-md-end">
            <Button size="small" icon="pi pi-pencil" outlined severity="success" @click="onEdit(list)" />
            <Button
              size="small"
              v-if="list.default_delivery_address === null"
              icon="pi pi-trash"
              outlined
              severity="danger"
              @click="onDelete(list)"
            />
          </div>
        </div>
      </div>
    </template>

    <div class="row">
      <!-- <div class="col d-inline-flex justify-content-end align-items-center gap-3">
        <Button severity="secondary" outlined :label="$t('general.back')" @click="router.push('home')"></Button> -->
      <!-- <Button :label="$t('general.clear')" severity="secondary" outlined icon="pi pi-times" @click.prevent="onClickReset" />  -->
      <!-- </div>  -->
    </div>

    <template #title-right>
      <div>
        <Button icon="pi pi-plus" size="small" :label="$t('general.add')" @click="onAdd()" />
      </div>
    </template>
  </NHealthPage>
</template>

<script setup lang="ts">
import { FileItem } from "@/components/content/interface";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import { useContractService } from "@/services/contract.service";
import { useDataOptionService } from "@/services/data-options.service";
import { Option, ServerResponse } from "@/services/model/common.model";
import { DeliveryAddresses, DeliveryAddressesRes } from "@/services/model/delivery-address.model";
import { useDeliveryAddressService } from "@/services/delivery-address.service";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { AxiosError, AxiosResponse } from "axios";
import { capitalize, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const toast = toastMsg();
const notification = useNotification();
const deliveryAddrService = useDeliveryAddressService();

const listValue = ref<DeliveryAddressesRes[]>([{}]);
const isView = ref(false);

async function onLoad() {
  try {
    await searchDeliveryAddress();
  } catch (err) {
    notification.error({ error: err });
  }
}

async function searchDeliveryAddress() {
  const response = await deliveryAddrService.getDeliveryAddressList();
  const { data } = response.data;

  listValue.value = data;
  //console.log(listValue.value);
}

function onAdd() {
  void router.push({ name: "address-form", params: { mode: "create" } });
}

function onEdit(list: DeliveryAddresses) {
  void router.push({ name: "address-form", params: { mode: "update", id: list.uuid } });
}

async function onDelete(list: DeliveryAddresses) {
  try {
    const result = await notification.deleteConfirm();
    if (result.isConfirmed) {
      await deliveryAddrService.deleteById(list.uuid!);
      listValue.value = listValue.value.filter((f) => f.uuid != list.uuid);
      toast.success("Delete complete");
    }
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onSetDefault(list: DeliveryAddresses) {
  try {
    await deliveryAddrService.setDefault(list.uuid!);
    toast.success("Set default complete");

    await searchDeliveryAddress();
  } catch (err) {
    notification.error({ error: err });
  }
}
</script>
