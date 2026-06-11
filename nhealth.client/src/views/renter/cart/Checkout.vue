<template>
  <div class="w-100 h-100 cart py-5 p-0">
    <div class="container-xl" v-if="place_order === 'N' && form?.merchants?.length > 0">
      <h2 class="mb-3 fw-bold">Checkout</h2>
      <div class="row" v-if="form?.merchants?.length > 0">
        <div class="col-12 col-md-8">
          <div class="card border-0 p-3 mb-3">
            <h5 class="fw-bold">Delivery Address</h5>
            <div class="row">
              <div class="col-6 col-md-9">
                <h6 class="text-muted" style="line-height: 1.5">
                  <span class="material-symbols-outlined me-2">location_on</span>
                  {{ form.delivery_address?.contract_name }}
                </h6>
                <h6 class="text-muted" style="line-height: 1.5">
                  {{ form.delivery_address?.street_address }} {{ form.delivery_address?.sub_district }}, {{ form.delivery_address.city }},
                  {{ form.delivery_address.state }}, {{ form.delivery_address.zip_code }}
                </h6>
              </div>
              <div class="col-6 col-md-3 d-flex justify-content-end align-items-start align-items-md-center pe-4">
                <!-- <span class="ms-2">
                  <Badge class="p-badge-secondary rounded text-dark" severity="secondary" style="background: var(--gray-color)" value="Default">
                  </Badge>
                </span> -->
                <!-- <router-link :to="{ name: 'profile-info' }" class="text-primary">
                  <span class="material-symbols-outlined me-2 text-primary">edit </span>
                  Change
                </router-link> -->
                <a type="button" @click="onSelectAddress" class="d-flex align-items-center">
                  <span class="material-symbols-outlined me-2 text-primary">edit</span>
                  Change
                </a>
              </div>
            </div>
          </div>
          <div class="card border-0 p-3 mb-3">
            <h5 class="fw-bold mb-3">Shipping Option</h5>
            <div class="col-6 col-md-4 py-2 px-3 card bordered-2 border-primary">
              <div class="flex align-items-center">
                <RadioButton class="" v-model="shipping_checked" disabled :value="shipping_checked" />
                <label class="ml-2 ms-3 text-dark">Ships by {{ form.shipping.shipping_name }}</label>

                <h6 class="text-muted" style="margin-left: 36px">Expected shipping:</h6>
                <h6 class="text-dark mb-0" style="margin-left: 36px">
                  {{ form.shipping.shipping_price !== "0" ? form.shipping.shipping_price : "Free" }}
                </h6>
              </div>
            </div>
          </div>
          <div class="card border-0 p-3 mb-3">
            <h5 class="fw-bold mb-3">Payment Option</h5>
            <div class="col-6 col-md-4 py-2 px-3 card bordered-2 border-primary">
              <div class="flex align-items-center">
                <RadioButton class="" v-model="shipping_checked" disabled :value="shipping_checked" />
                <label class="ml-2 ms-3 text-dark">Offline Payment</label>
              </div>
            </div>
          </div>
          <Divider class="my-5" />
          <h5 class="fw-bold mb-3">Product Order</h5>
          <template v-for="merchant in form.merchants" :key="merchant.uuid">
            <Card class="mb-3">
              <template #title>
                <div class="row">
                  <div class="col-8 col-lg-10 col-sm-8 col-xs-6">
                    <div class="h-100 d-flex align-items-center">
                      <span class="material-symbols-outlined me-2"> storefront </span>
                      <span class="fw-bold text-dark mt-1">{{ merchant.merchant_name }}</span>
                    </div>
                  </div>
                  <div class="col-4 col-lg-2 col-sm-4 col-xs-6">
                    <div class="row">
                      <span class="text-primary mt-1 text-end text-lg-end">฿{{ merchant.total }}</span>
                    </div>
                  </div>
                </div>
              </template>
              <template #content>
                <template v-for="(item, i) in merchant.items" :key="i">
                  <Divider class="product-divider" />
                  <div class="row">
                    <div class="col-2">
                      <img class="w-100 mb-2 product-image" :src="item.sku_image_src" :alt="item.product_name" />
                    </div>
                    <template v-if="device.isMobile.value">
                      <div class="col-10">
                        <p class="mb-1 pe-2" style="font-size: 16px; color: #222222; overflow-wrap: anywhere">{{ item.product_name }}</p>
                        <p class="mb-1">{{ item.brand.brand_name_en }}</p>
                        <p class="mb-1">{{ item.product_options }}</p>
                        <h6 style="font-size: 16px; color: #222222" class="w-100">
                          ฿{{ item.unit_price }}
                          <span class="fs-6" v-if="item.sales_type === 'rent'"> {{ !!item.rental_option ? `/ ${item.rental_option}` : "" }} </span>
                        </h6>
                        <p class="">Qty {{ item.qty }}</p>
                        <template v-if="item.sales_type === 'rent'">
                          <span class="ms-2 badge-gradient-bg">
                            <Badge
                              class="text-capitalize"
                              :class="{
                                'gradient-primary': item.rental_plan === 'one_time',
                                'gradient-warning': item.rental_plan === 'monthly',
                              }"
                              :value="item.rental_plan.replace(/_/g, ' ')"
                            >
                            </Badge>
                          </span>
                          <p class="mb-0 mt-2">Start: <span v-dateFormat="item.start_date" /></p>
                          <p class="mb-0">
                            <span v-if="item.rental_plan === 'one_time'">End: <span v-dateFormat="item.end_date" /></span> ({{ item?.rental_period }})
                          </p>
                        </template>
                        <p class="mb-0"></p>
                        <h5 class="fw-bold text-primary">฿{{ item.price }}</h5>
                      </div>
                    </template>

                    <template v-else>
                      <div class="col-4">
                        <p class="mb-1 pe-2" style="font-size: 16px; color: #222222; overflow-wrap: anywhere">{{ item.product_name }}</p>
                        <p class="mb-1">{{ item.brand.brand_name_en }}</p>
                        <p class="mb-1">{{ item.product_options }}</p>
                      </div>
                      <div class="col-1 text-center d-flex align-items-center justify-content-end">
                        <div class="">
                          <h6 style="font-size: 16px; color: #222222" class="w-100 mb-0">฿{{ item.unit_price }}</h6>
                          <p v-if="item.sales_type === 'rent'">{{ !!item.rental_option ? `/ ${item.rental_option}` : "" }}</p>
                        </div>
                      </div>
                      <template v-if="item.sales_type === 'rent'">
                        <div class="col-1 d-flex align-items-center">
                          <div class="w-100">
                            <p class="text-center">Qty {{ item.qty }}</p>
                          </div>
                        </div>
                        <div class="col-3 text-center d-flex align-items-center">
                          <div>
                            <span class="ms-2 badge-gradient-bg">
                              <Badge
                                class="text-capitalize"
                                :class="{
                                  'gradient-primary': item.rental_plan === 'one_time',
                                  'gradient-warning': item.rental_plan === 'monthly',
                                }"
                                :value="item.rental_plan.replace(/_/g, ' ')"
                              >
                              </Badge>
                            </span>
                            <p class="mb-0 mt-2">Start: <span v-dateFormat="item.start_date" /></p>
                            <p class="mb-0" v-if="item.rental_plan === 'one_time'">End: <span v-dateFormat="item.end_date" /></p>
                            <p class="mb-0">({{ item?.rental_period }})</p>
                          </div>
                        </div>
                      </template>
                      <template v-else>
                        <div class="col-4 d-flex align-items-center text-center">
                          <h6 style="font-size: 16px; color: #222222" class="w-100 mb-0">Qty {{ item.qty }}</h6>
                        </div>
                      </template>
                      <div class="col-1 d-flex justify-content-end align-items-center">
                        <h5 class="fw-bold text-primary">฿{{ item.price }}</h5>
                      </div>
                    </template>
                  </div>
                  <div class="row" v-if="item.sales_type === 'rent'">
                    <div class="col-8 offset-2">
                      <span class="fw-bold text-dark">Subtotal</span>
                    </div>
                    <div class="col-2">
                      <div class="row">
                        <span class="fw-bold text-dark text-end">฿{{ item.sub_total }}</span>
                      </div>
                    </div>
                  </div>
                </template>
              </template>
            </Card>
          </template>
        </div>

        <div class="col-md-4 col-12">
          <div class="card bg-white border-0 p-3">
            <h4 class="fw-bold mb-3">Order Summary</h4>
            <!-- <div class="d-flex justify-content-between align-items-center fs-5">
              <p class="fs-6 text-muted">Subtotal ({{ form.order_summary.item_count }} products)</p>
              <p class="fs-6">฿{{ form.order_summary.total_price }}</p>
            </div>
            <div class="d-flex justify-content-between align-items-center fs-5 mb-3">
              <p class="fs-6 text-muted">Shipping fee</p>
              <p class="fs-6">Free</p>
            </div>

            <div class="price p-3 fs-6 mb-3" style="background: #f5f5f5; border-radius: 8px">
              <h4 class="mb-2 d-flex justify-content-between align-items-center" :class="[{'fw-bold':(sale_type?.sales_type === 'sale')}]">
                <span class="text-drak fs-6">Total {{ (sale_type?.sales_type === 'rent' ? '/ Month' : '') }}</span>
                <span class="text-primary" :class="[{'fw-bold':(sale_type?.sales_type === 'sale')}]">฿{{ form.order_summary.total_price }}</span>
              </h4> 
              <h4 class="fw-bold mb-2 d-flex justify-content-between align-items-center" v-if="sale_type?.sales_type === 'rent'">
                Total Amount 
                <span class="text-primary fw-bold">฿{{ form.order_summary.grand_total_price }}</span>
              </h4>
            </div> -->
            <template v-if="sale_type?.sales_type === 'rent'">
              <div class="d-flex justify-content-between align-items-center fs-5">
                <p class="fs-6 text-muted mb-1">Shipping fee</p>
                <p class="fs-6 mb-1">Free</p>
              </div>
              <div class="d-flex justify-content-between align-items-center fs-5">
                <!-- <p class="fs-6 text-muted">Subtotal ({{ form.order_summary.item_count }} products)</p> -->
                <span class="fs-5 mb-0">Subtotal</span>
                <span class="fs-5 text-primary">฿{{ form.order_summary.total_price }}</span>
              </div>
              <div class="d-flex justify-content-between align-items-center fs-5">
                <!-- <p class="fs-6 text-muted">Subtotal ({{ form.order_summary.item_count }} products)</p> -->
                <span class="fs-5 fw-bold mb-0">Total</span>
                <span class="fs-5 text-primary fw-bold">฿{{ form.order_summary.grand_total_price }}</span>
              </div>
              <p class="d-flex justify-content-end mb-0">(VAT included)</p>

              <div class="price p-3 fs-6 mb-3" style="background: #f5f5f5; border-radius: 8px">
                <h4 class="mb-2 d-flex justify-content-between align-items-center" v-if="form.order_summary.total_day !== '0'">
                  <h5 class="mb-0">Total <span>/ Day</span></h5>
                  <span class="text-primary">฿{{ form.order_summary.total_day }}</span>
                </h4>
                <h4 class="mb-2 d-flex justify-content-between align-items-center" v-if="form.order_summary.total_month !== '0'">
                  <h5 class="mb-0">Total <span>/ Month</span></h5>
                  <span class="text-primary">฿{{ form.order_summary.total_month }}</span>
                </h4>
              </div>
            </template>
            <template v-else>
              <div class="d-flex justify-content-between align-items-center fs-5">
                <p class="fs-6 text-muted mb-1">Shipping fee</p>
                <p class="fs-6 mb-1">Free</p>
              </div>
              <div class="d-flex justify-content-between align-items-center fs-5">
                <p class="fs-6 text-muted">Subtotal ({{ form.order_summary.item_count }} products)</p>
                <p class="fs-6">฿{{ form.order_summary.total_price }}</p>
              </div>
              <div class="d-flex justify-content-between align-items-center fs-5">
                <span class="fs-5 fw-bold mb-0">Total Amount</span>
                <span class="fs-5 text-primary fw-bold">฿{{ form.order_summary.grand_total_price }}</span>
              </div>
              <p class="d-flex justify-content-end text-muted">(VAT included)</p>

              <!-- <div class="price p-3 fs-6 mb-3" style="background: #f5f5f5; border-radius: 8px">
                <h4 class="mb-2 d-flex justify-content-between align-items-center" >
                  <h4 class="mb-0" :class="[{'fw-bold':(selectTab === 'sale')}]">Total <span v-if="selectTab === 'rent'">/ Month</span></h4>
                  <span class="text-primary" :class="[{'fw-bold':(selectTab === 'sale')}]" >฿{{ form.order_summary.total_price }}</span>
                </h4>
                <h4 class="fw-bold mb-2 d-flex justify-content-between align-items-center" v-if="selectTab === 'rent'">
                  <h4 class="fw-bold mb-0">Total Amount</h4>
                  <span class="text-primary fw-bold">฿{{ form.order_summary.grand_total_price }}</span>
                </h4>
                <p class="d-flex justify-content-end mb-0">(VAT excluded)</p>
              </div>               -->
            </template>
            <template v-if="!device.isMobile.value">
              <Button class="btn p-button-primary text-white no-shadow p-3" @click="onCheckout"> Place Order </Button>
            </template>
            <template v-else>
              <div class="checkout-mobile">
                <div class="d-flex justify-content-between">
                  <div class="p-4 d-flex align-items-center flex-wrap w-100" style="width: 90% !important">
                    <!-- <div class="text-dark mb-1 w-100 d-flex align-items-baseline">
                      <span>Total</span>
                      <span class="text-primary fs-6 flex-grow-1 text-end" style="float: right">฿{{ form.order_summary.total_price }}</span>
                    </div> -->
                    <div class="fw-bold text-dark mb-0 w-100 d-flex align-items-baseline" v-if="sale_type?.sales_type === 'rent'">
                      <!-- <span>Total Amount</span>  -->
                      <span>Total</span>
                      <span class="text-primary fw-bold fs-6 flex-grow-1 text-end" style="float: right"
                        >฿{{ form.order_summary.grand_total_price }}</span
                      >
                    </div>
                  </div>
                  <div class="checkout-mobile-btn align-items-center text-white justify-content-center fs-6" @click="onCheckout">Place Order</div>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>

    <div class="container-xl" v-else-if="place_order === 'N' && form?.merchants?.length === 0">
      <div class="row">
        <div class="col-md-4 col-2"></div>
        <div class="col-md-4 col-8">
          <div class="card border-0 p-3 mb-3 d-flex align-items-center justify-content-end">
            <h1><span class="material-symbols-outlined me-2 text-" style="font-size: 58px; color: #1659d4">add_shopping_cart</span></h1>
            <p class="text-muted fs-5">No rental product in cart</p>
            <div class="d-grid gap-2">
              <Button label="Explore More Products" class="p-button p-component fw-bold" @click="gotoRenter" />
            </div>
          </div>
        </div>
        <div class="col-md-4 col-2"></div>
      </div>
    </div>
    <!-- -->
    <div class="container-xl" v-if="place_order === 'Y'">
      <div class="row">
        <div class="col-0 col-md-3"></div>
        <div class="col-12 col-md-6">
          <div class="card border-0 p-3 mb-3 d-flex align-items-center justify-content-end">
            <h1><span class="material-symbols-outlined me-2 text-success" style="font-size: 58px; color: #00a371">check_circle</span></h1>
            <h2 class="text-dark fw-bold">Order Confirmed!</h2>
            <p class="text-dark fs-5 text-center">
              Your order has been confirmed and is now being processed.
              <br />
              You will receive a confirmation email shortly with all the details of your rental.
            </p>
            <div class="row">
              <div class="col-12">
                <Button
                  :label="$t('cm.goto', { msg: $t('cm.marketplace') })"
                  class="p-button p-component p-button-outlined me-2 fw-bold"
                  @click="gotoRenter"
                />
                <Button :label="$t('cm.seeOrderDetail')" class="p-button p-component fw-bold" @click="gotoOrderDetail" />
              </div>
            </div>
          </div>
        </div>
        <div class="col-0 col-md-3"></div>
      </div>
    </div>
  </div>

  <Dialog
    v-model:visible="deliveryAddressModal.display"
    :modal="true"
    position="top"
    :draggable="false"
    :closable="false"
    :style="{ width: `${device.isMobile.value ? '95vw' : '50vw'}`, marginTop: '60px' }"
    @hide="onHideList" 
    :breakpoints="{ '1199px': '75vw', '575px': '90vw' }" 
 
  >
    <template #header>
      <div class="col-12 pt-1 pt-md-1 px-1 px-md-3">
        <div class="w-100 d-inline-flex justify-content-end align-items-center gap-3 px-2">
          <Button icon="pi pi-plus" size="small" label="Add New Address" @click="onCreateAddress"></Button>
        </div>
      </div>
    </template>
    <template #default>
      <div>
        <DeliveryAddressList :formDeliveryAddress="formDeliveryAddress" v-model="deliveryAddressChoose" />
      </div>
    </template>

    <template #footer>
      <div class="col-12">
        <div class="w-100 d-inline-flex justify-content-center align-items-center gap-3">
          <Button :label="$t('general.save')" @click.prevent="onClickSave" />
          <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="deliveryAddressModal.display = false" />
        </div>
      </div>
    </template>
  </Dialog>

  <Dialog
    v-model:visible="addDeliveryAddressModal.display"
    :modal="true"
    position="top"
    :draggable="false"
    :style="{ width: `${device.isMobile.value ? '95vw' : '40vw'}` }"
    header="Add new shipping Address"
    @hide="onHideAdd"
    @show="onShowAdd"
  >
    <DeliveryAddressAdd @on:close="addDeliveryAddressClose" @on:add="addDeliveryAddressSave" />
  </Dialog>
</template>

<script lang="ts">
import { useCartService } from "@/services/cart.service";
import { useDeliveryAddressService } from "@/services/delivery-address.service";
import { useCommonService } from "@/services/common.service";
import { useNotification } from "@/stores/notification.store";
import { defineComponent } from "vue";
import { useDevice } from "@/stores/device.store";
import { useCartStore } from "@/stores/cart.store";
import DeliveryAddressList from "@/components/content/delivery-address/DeliveryAddressList.vue";
import DeliveryAddressAdd from "@/components/content/delivery-address/DeliveryAddressAdd.vue";
export default defineComponent({
  components: { DeliveryAddressList, DeliveryAddressAdd },
  setup: () => ({
    cartService: useCartService(),
    commonService: useCommonService(),
    notification: useNotification(),
    device: useDevice(),
    useCartStore,
    deliveryAddrService: useDeliveryAddressService(),
  }),
  data() {
    return {
      form: {} as any,
      place_order: "N",
      place_order_id: "",
      shipping_checked: true,
      sale_type: this.$route.query,
      formDeliveryAddress: [],
      deliveryAddressChoose: undefined,
      deliveryAddressDefault: null,
      deliveryAddressModal: { display: false, data: null },
      addDeliveryAddressModal: { display: false, data: null },
    };
  },
  async mounted() {
    await this.getProductDetail();

    await this.searchDeliveryAddress();
  },
  methods: {
    async getProductDetail() {
      let _res = await this.cartService.getList(this.sale_type);

      this.form = _res.data;

      await this.getImageSKU();
    },
    async getImageSKU() {
      for (let item of this.form.merchants) {
        for (let image of item.items) {
          let img = "../assets/no-image.jpg";
          image.sku_image_src = img;

          this.commonService
            .getImage(image.sku_image)
            .then((res) => {
              img = res;
              image.sku_image_src = img;
            })
            .catch((error) => {});
        }
      }
    },
    async onCheckout() {
      try {
        let parm = {
          sales_type: this.sale_type["sales_type"],
          contract_name: this.form.delivery_address.contract_name,
          street_address: this.form.delivery_address.street_address,
          sub_district: this.form.delivery_address.sub_district,
          city: this.form.delivery_address.city,
          state: this.form.delivery_address.state,
          zip_code: this.form.delivery_address.zip_code,
          tel_no: this.form.delivery_address.tel_no,
        };
        let res = await this.cartService.checkoutPlaceOrder(parm);
        if (res.data.code === 200) {
          this.place_order = "Y";
          this.place_order_id = res.data.data.order_uuid;
          await this.getProductDetail();
          this.useCartStore.commit("cartAmount");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      } catch (error: any) {
        // console.error( error );
        const {
          data: { message },
        } = error?.response;

        this.notification.error({ message, error });
      }
    },
    gotoRenter() {
      this.$router.push({ name: "renter-home" });
    },
    gotoOrderDetail() {
      this.$router.push({ name: "renter-order-history", params: {} });
    },
    async onSelectAddress() {
      this.deliveryAddressModal.display = true;
    },
    onCreateAddress() {
      this.deliveryAddressModal.display = false;
      this.addDeliveryAddressModal.display = true;
    },
    onClickSave() {
      this.deliveryAddressDefault = this.formDeliveryAddress.find((f) => f.uuid == this.deliveryAddressChoose);

      this.form.delivery_address = Object.assign(this.form.delivery_address, this.deliveryAddressDefault);

      this.deliveryAddressModal.display = false;
    },
    async searchDeliveryAddress() {
      const response = await this.deliveryAddrService.getDeliveryAddressList();
      const { data } = response.data;

      this.formDeliveryAddress = data;
      this.deliveryAddressDefault = this.formDeliveryAddress.find((f) => !!f.default_delivery_address);

      this.form.delivery_address = Object.assign(this.form.delivery_address, this.deliveryAddressDefault);
      this.deliveryAddressChoose = this.deliveryAddressDefault?.uuid;
    },
    addDeliveryAddressClose() {
      this.addDeliveryAddressModal.display = false;
    },
    async addDeliveryAddressSave() {
      await this.searchDeliveryAddress();
      this.addDeliveryAddressModal.display = false;
    },
    onHideList() {
      document.body.style.overflow = "";
    },
    onShowAdd() {
      document.body.style.overflow = "hidden";
    },
    onHideAdd() {
      this.deliveryAddressModal.display = true;
      document.body.style.overflow = "hidden";
    },
  },
});
</script>

<style>
.checkout-mobile {
  height: 80px;
  background: rgb(255 255 255);
  position: fixed;
  bottom: 0;
  width: 100%;
  left: 0;
  z-index: 100;
}
.checkout-mobile-btn {
  background: rgb(22, 89, 212);
  width: 140px;
  height: 80px;
  position: relative;
  display: flex;
  float: right;
}
</style>
