<template>
  <div class="my-3">
    <template v-if="form && loaded === 'Y'">
      <div class="container-xl mb-5 mt-4" id="breadcrumb">
        <div class="row">
          <div class="col-12 gap-3">
            <router-link :to="{ name: 'product-list' }">
              <span class="text-muted">{{ $t("approval.delivery.list_product") }}</span>
            </router-link>
            <span class="pi pi-angle-right mx-2"></span>
            <router-link :to="{ name: 'product-list', query: { category: form.category.category_name } }">
              <span class="text-secondary">{{ form?.category?.category_name }}</span>
            </router-link>
            <span class="pi pi-angle-right mx-2"></span>
            <span class="text-dark">{{ form.product_name }}</span>
            <!-- <Breadcrumb :home="home" :model="items" /> -->
          </div>
        </div>
      </div>

      <div class="container-xl mb-3 pb-4" id="product_detail">
        <div class="row">
          <div class="col-12 col-md-6">
            <template v-if="no_image">
              <div class="d-flex justify-content-center">
                <img class="w-100 mb-2" :src="no_image" :alt="form.product_name" />
              </div>
            </template>
            <template v-else>
              <Galleria
                :value="images"
                :responsiveOptions="responsiveOptions"
                :numVisible="5"
                :circular="true"
                :showItemNavigators="true"
                :containerStyle="`max-height: ${device.isMobile.value ? 'unset' : '360px;'}`"
              >
                <template #item="slotProps">
                  <Image
                    :src="slotProps.item"
                    :alt="form.product_name"
                    image-style="width: 100%; height: auto;max-height: 300px;"
                    @click="show_image = true"
                  />
                </template>
                <template #thumbnail="slotProps">
                  <img :src="slotProps.item" :alt="form.product_name" style="display: block; max-width: 60px; max-height: 60px; height: 50px" />
                </template>
              </Galleria>

              <Galleria
                :value="images"
                :responsiveOptions="responsiveOptions"
                :numVisible="5"
                :circular="true"
                :showItemNavigators="true"
                containerStyle="max-width: 50%"
                :baseZIndex="1100000"
                :fullScreen="true"
                v-model:visible="show_image"
              >
                <template #item="slotProps">
                  <Image :src="slotProps.item" :alt="form.product_name" image-style="width: 100%; height: auto;display: block;max-height: 85vh;" />
                </template>
                <template #thumbnail="slotProps">
                  <img :src="slotProps.item" :alt="form.product_name" style="display: block; max-width: 60px; max-height: 60px; height: 50px" />
                </template>
              </Galleria>
            </template>
          </div>
          <div class="col-12 col-md-6">
            <h3 class="fw-bold">{{ form.product_name }}</h3>
            <Badge value="OUT OF STOCK" style="line-height: 1.6rem" class="rounded-1 mb-3" severity="danger" v-if="selected.stock === 0"></Badge>
            <p class="text-success fw-bold" v-else>{{ $t("general.avaliable") }}: {{ selected.stock }}</p>
            <div class="price p-3" style="background: #f5f5f5; border-radius: 8px">
              <!-- <h4 class="fw-bold mb-0">฿{{ selected.price }} / Month</h4> -->
              <h4 class="fw-bold mb-0">
                ฿{{ selected.price }} <span v-if="form.sales_type == 'rent'">{{ selected.suffixrental_option || "" }}</span>
              </h4>
            </div>

            <div class="row my-4 d-flex align-items-center" v-for="va in form.tier_variations" :key="va.index" id="row_variation">
              <div class="col-3">
                <p class="fw-semibold text-muted mb-0">{{ va.name }}</p>
              </div>
              <div class="col-9">
                <!-- <template v-if="selected.stock === 0">
                  <SelectButton class="product-variant product-disabled" :options="va.options" aria-labelledby="basic" disabled />
                </template>
                <template v-else> -->
                <SelectButton
                  class="product-variant"
                  v-model="selected_sku_index[va.index]"
                  :options="va.options"
                  aria-labelledby="basic"
                  @click="onSelectVariant(va, va.name, va.index)"
                />
                <!-- </template> -->
              </div>
            </div>

            <!-- fixed element -->
            <div class="row my-4">
              <div class="col-3">
                <p class="fw-semibold text-muted mb-0">{{ $t("general.qty") }}</p>
              </div>
              <div class="col-9">
                <InputNumber
                  v-model="form.qty"
                  inputId="horizontal-buttons"
                  :step="1"
                  :min="1"
                  :max="selected.stock"
                  showButtons
                  class="product-qty"
                  buttonLayout="horizontal"
                  incrementButtonIcon="pi pi-plus"
                  decrementButtonIcon="pi pi-minus"
                  :disabled="selected.stock === 0"
                  style="width: 50px"
                />
              </div>
            </div>

            <template v-if="form.sales_type === 'rent'">
              <div class="row my-4">
                <div class="col-3">
                  <p class="fw-semibold text-muted mb-0">{{ $t("general.rental.type") }}</p>
                </div>
                <div class="col-9">
                  <template v-if="selected.stock === 0">
                    <SelectButton
                      class="product-variant product-disabled"
                      :options="options.rental_type"
                      optionLabel="name"
                      optionValue="value"
                      aria-labelledby="basic"
                      disabled
                    />
                  </template>
                  <template v-else>
                    <SelectButton
                      class="product-variant"
                      v-model="selected.rental_type"
                      :options="options.rental_type"
                      aria-labelledby="basic"
                      @change="onRentalChange"
                      optionLabel="name"
                      optionValue="value"
                      optionDisabled="constant"
                    />
                  </template>
                </div>
              </div>
              <div class="row my-4">
                <div class="col-3">
                  <p class="fw-semibold text-muted mb-0">{{ $t("general.rent") }}</p>
                </div>
                <div class="col-9">
                  <template v-if="selected.stock === 0">
                    <SelectButton
                      class="product-variant product-disabled"
                      :options="options.rent"
                      optionLabel="name"
                      optionValue="value"
                      aria-labelledby="basic"
                      disabled
                    />
                  </template>
                  <template v-else>
                    <SelectButton
                      class="product-variant"
                      v-model="selected.rental_option"
                      :options="options.rent"
                      aria-labelledby="basic"
                      @change="onRentOptionChange"
                      optionLabel="name"
                      optionValue="value"
                      optionDisabled="constant"
                    />
                  </template>
                </div>
              </div>
              <div class="row my-4">
                <div class="col-3">
                  <p class="fw-semibold text-muted mb-0">{{ $t("general.rent.period") }}</p>
                </div>

                <div class="col-9 d-flex justify-content-start">
                  <span class="p-float-label me-2">
                    <Calendar
                      class="product-date"
                      v-model="selected.start_date"
                      dateFormat="dd/mm/yy"
                      inputId="start_date"
                      showIcon
                      :maxDate="selected.end_date"
                      :disabled="selected.stock === 0"
                    />
                    <label for="start_date"> {{ $t("return.start_date") }}</label>
                  </span>
                  <span class="p-float-label">
                    <Calendar
                      class="product-date"
                      dateFormat="dd/mm/yy"
                      v-model="selected.end_date"
                      inputId="end_date"
                      :minDate="selected.start_date"
                      showIcon
                      :disabled="selected.rental_type === 'monthly' || selected.stock === 0"
                    />
                    <label for="end_date">{{ $t("return.end_date") }}</label>
                  </span>
                </div>
              </div>
            </template>

            <div class="row my-4">
              <div class="col-12 d-grid gap-2">
                <Button class="btn p-button-primary text-white no-shadow p-3" @click="onAddToCart" :disabled="selected.stock === 0">
                  <span class="material-symbols-outlined me-2"> shopping_cart </span> {{ $t("general.add.to.card") }}
                </Button>
                <div class="toast-badge p-2" v-if="invalid === 'Y'">
                  <p class="mb-0">
                    <span class="material-symbols-outlined mt-2 me-1 text-warning"> warning </span>
                    {{ $t("general.product.warning.start") }}
                    <span v-if="form.sales_type === 'rent'"> {{ $t("general.product.option.detail") }} </span>
                    {{ $t("general.product.warning.end") }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="container-xl my-2" id="product_store">
        <div class="card d-flex justify-content-start py-2 px-3">
          <div class="row">
            <div class="col-md-3 col-12 d-flex align-items-center">
              <span class="material-symbols-outlined me-2"> storefront </span>
              <span class="fw-bold">{{ form.merchant?.merchant_name }}</span> 
              <!-- <Divider layout="vertical" /> -->
            </div>
            <!-- <div class="col-md-9 col-12">
              <Button :label="$t('general.view.store')" disabled class="p-button p-component p-button-outlined" />
            </div> -->
          </div>
        </div>
      </div>
      <div class="container-xl my-2" id="product_specifications">
        <div class="card d-flex justify-content-start py-2 px-3">
          <div class="d-flex align-items-center">
            <span class="me-4 fw-bold text-dark"> {{ $t("general.product.spec") }}</span>
          </div>
          <hr style="color: #dbdbdb; margin: 16px 0" />
          <div class="product_specifications-detail">
            <div class="row">
              <div class="col-4 col-md-2">
                <p class="fw-bold text-grey-700">{{ $t("product.category") }}</p>
              </div>
              <div class="col-8 col-md-10">
                <router-link :to="{ name: 'product-list', query: { category: form.category.category_name } }">
                  <span class="text-primary">{{ form.category.category_name }}</span>
                </router-link>
              </div>
            </div>
            <div class="row">
              <div class="col-4 col-md-2">
                <p class="fw-bold text-grey-700">{{ $t("general.brand") }}</p>
              </div>
              <div class="col-8 col-md-10">
                <router-link :to="{ name: 'product-list', query: { brand: form.brand.brand_name_en } }">
                  <span class="text-primary">{{ form.brand.brand_name_en }}</span>
                </router-link>
              </div>
            </div>
            <div class="row">
              <div class="col-4 col-md-2">
                <p class="fw-bold text-grey-700">{{ $t("general.model") }}</p>
              </div>
              <div class="col-8 col-md-10">
                <p class="text-grey-900">{{ form.model.model_name }}</p>
              </div>
            </div>
            <div class="row">
              <div class="col-4 col-md-2">
                <p class="fw-bold text-grey-700">{{ $t("product_label_name") }}</p>
              </div>
              <div class="col-8 col-md-10">
                <p class="text-grey-900">{{ form.product_name }}</p>
              </div>
            </div>
            <div class="row" v-for="va in form.tier_variations" :key="va.index">
              <div class="col-4 col-md-2">
                <p class="fw-bold text-grey-700">{{ va.name }}</p>
              </div>
              <div class="col-8 col-md-10">
                <p class="text-grey-900">{{ selected_sku_index[va.index] }}</p>
              </div>
            </div>
            <div class="row">
              <div class="col-4 col-md-2">
                <p class="fw-bold text-grey-700">{{ $t("product.id") }}</p>
              </div>
              <div class="col-8 col-md-10">
                <p class="text-grey-900">{{ form.product_code }}</p>
              </div>
            </div>
            <div class="row">
              <div class="col-4 col-md-2">
                <p class="fw-bold text-grey-700">{{ $t("asset.sku") }}</p>
              </div>
              <div class="col-8 col-md-10">
                <p class="text-grey-900">{{ selected.sku.sku_no }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="container-xl my-2" id="product_descriptions">
        <div class="card d-flex justify-content-start py-2 px-3">
          <div class="d-flex align-items-center">
            <span class="me-4 fw-bold text-dark"> {{ $t("general.product.dec") }}</span>
          </div>
          <hr style="color: #dbdbdb; margin: 16px 0" />
          <div class="product_specifications-detail">
            <div class="row">
              <div class="col-12">
                <p class="" style="white-space: pre-line; white-space: pre-wrap">
                  {{ form.product_detail_recommend }}
                </p>
                <p class="" style="white-space: pre-line; white-space: pre-wrap">
                  {{ form.product_detail }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
    <template v-if="loaded === 'N'">
      <div class="container-xl mb-3" style="height: 40vh">
        <no-results-found />
      </div>
    </template>
  </div>

  <Dialog
    id="modalAddCart"
    v-model:visible="addToCartModal.display"
    modal
    :header="$t('general.product.success.to.add')"
    :style="{ width: `${device.isMobile.value ? '95vw' : '45vw'}` }"
    class=""
  >
    <div class="row">
      <div class="col-12 col-md-6 d-flex justify-content-center align-items-center">
        <img class="w-100 mb-2 product-image" :src="addToCartModal.data?.sku_image_src" :alt="addToCartModal.data?.product_name" />
      </div>
      <div class="col-12 col-md-6 mt-2 mb-3">
        <h5 style="overflow-wrap: break-word" class="fw-bold">{{ addToCartModal.data?.product_name }}</h5>
        <p class="fw-bold">{{ addToCartModal.data?.brand.brand_name_en }}</p>
        <p>{{ addToCartModal.data?.product_options }}</p>
        <p v-if="addToCartModal.data?.sales_type === 'rent'">
          ฿{{ addToCartModal.data?.unit_price }} <span>{{ this.selected.suffixrental_option || "" }}</span>
        </p>
        <p>{{ $t("general.qty") }}: {{ addToCartModal.data?.qty }}</p>
        <template v-if="addToCartModal.data?.sales_type === 'rent'">
          <p class="fw-bold">
            {{ $t("approval.delivery.rental_plan") }}
            <span class="ms-2 badge-gradient-bg">
              <Badge
                class="text-capitalize"
                :class="{
                  'gradient-primary': addToCartModal.data?.rental_plan === 'one_time',
                  'gradient-warning': addToCartModal.data?.rental_plan === 'monthly',
                }"
                :value="addToCartModal.data?.rental_plan.replace(/_/g, ' ')"
              >
              </Badge>
            </span>
          </p>
          <p class="fw-bold">
            {{ $t("general.rental.option") }}
            <span class="ms-2 badge-gradient-bg">
              <Badge
                class="text-capitalize"
                :class="{
                  'gradient-primary': addToCartModal.data?.rental_option === 'day',
                  'gradient-warning': addToCartModal.data?.rental_option === 'month',
                  'gradient-danger': !addToCartModal.data?.rental_option,
                }"
                :value="addToCartModal.data?.rental_option?.replace(/_/g, ' ') || 'Not found.'"
              >
              </Badge>
            </span>
          </p>
          <p>
            {{ $t("return.start_date") }}: <span v-dateFormat="addToCartModal.data?.start_date" />
            <span v-if="addToCartModal.data?.rental_plan === 'monthly'"> (recurring)</span>
          </p>
          <p v-if="addToCartModal.data?.rental_plan === 'one_time'">
            {{ $t("return.end_date") }}: <span v-dateFormat="addToCartModal.data?.end_date" />
            <span> ({{ addToCartModal.data?.rental_period }})</span>
          </p>
        </template>

        <p class="fw-bold fs-3 text-primary">฿{{ addToCartModal.data?.price }}</p>
      </div>
      <div class="col-12 d-flex justify-content-center">
        <Button :label="$t('general.see.card')" class="p-button p-component p-button-outlined me-2 fw-bold" @click="onSeeCart" />
        <Button :label="$t('general.pay.now')" class="p-button p-component fw-bold" @click="onSeeCart" />
      </div>
    </div>
  </Dialog>
</template>

<script lang="ts">
import { httpService, getImage } from "@/services";
import { swalMsg } from "@/utils";
import { useDevice } from "@/stores/device.store";
import { useCartStore } from "@/stores/cart.store";
import { useUserStore } from "@/stores/user.store";
import { useCartService } from "@/services/cart.service";
import { useCatalogService } from "@/services/catalog.service";
import { defineComponent, nextTick } from "vue";
import { useCommonService } from "@/services/common.service";
import { toastMsg } from "@/utils";
import moment from "moment";

const suffixDay = "/ Day";
const suffixMonth = "/ Month";
export default defineComponent({
  name: "product-detail",
  setup: () => ({
    device: useDevice(),
    cartService: useCartService(),
    catalogService: useCatalogService(),
    commonService: useCommonService(),
    userStore: useUserStore(),
    toast: toastMsg(),
    useCartStore,
  }),
  data() {
    return {
      loaded: "",
      form: {} as any,
      uuid: this.$route.params.uuid,
      selected: { sku: {} as any, rental_type: "one_time", rental_option: null } as any,
      sku_options: [],
      selected_sku_index: [],
      invalid: "N",
      options: {
        rental_type: [
          { name: "One time", value: "one_time" },
          { name: "Monthly", value: "monthly", constant: true },
        ],
        rent: [
          { name: "Per Day", value: "day", constant: true },
          { name: "Per Month", value: "month", constant: true },
        ],
      },
      responsiveOptions: [
        {
          breakpoint: "991px",
          numVisible: 4,
        },
        {
          breakpoint: "767px",
          numVisible: 3,
        },
        {
          breakpoint: "575px",
          numVisible: 1,
        },
      ],
      images: [],
      no_image: null,
      show_image: false,
      addToCartModal: {
        display: false,
        data: null,
      } as any,
    };
  },
  async mounted() {
    await this.getProductDetail();
    await this.prepareImageGalleria();
  },
  async created() {},
  methods: {
    async getProductDetail() {
      try {
        let _res = await this.catalogService.searchCatalogItem(this.uuid);
        this.form = _res.data;
        if (this.form) {
          this.form.qty = this.form?.stock > 0 ? 1 : 0;
          this.selected_sku_index = new Array(this.form.tier_variations.length);
          this.loaded = "Y";
          this.prepareSkuOptions();
          this.applySelectedSku();
        } else {
          this.loaded = "N";
        }
      } catch (error) {
        this.loaded = "N";
      }
    },

    async prepareImageGalleria() {
      let img = "../../assets/no-image.jpg";
      if (this.form.product_images.length > 0) {
        for (let image of this.form.product_images) {
          this.commonService
            .getImage(image.uuid)
            .then((res) => {
              if (res) {
                img = res;
              }

              if (this.form.product_images.length === 1 && !res) {
                this.no_image = img;
              } else {
                this.images.push(img);
                this.no_image = null;
              }
            })
            .catch((err) => {
              this.no_image = img;
            });
        }
      } else {
        this.no_image = img;
      }
    },

    prepareSkuOptions() {
      let sku = this.form.skus;
      let option = sku.map((_opt) => {
        let opt = [];
        for (let t in this.form.tier_variations) {
          let i = parseInt(t) + 1;
          opt[t] = _opt[`option_value${i}`];
        }
        return opt;
      });

      this.sku_options = option;
    },

    applySelectedSku(index) {
      const sku = this.form.skus;
      let _sku = index !== null ? sku[index] : {};
      let uuid = index === 0 || index ? sku[index].uuid : null;

      if (!uuid && typeof index === "undefined") {
        for (let i in sku) {
          if (sku[i].uuid === this.uuid) {
            _sku = sku[i];
            index = i;
            let _opt = JSON.parse(JSON.stringify(this.sku_options[index]));
            this.selected.sku = _sku;
            // this.selected.price = _sku.price;
            this.selected.price = this.form.price;
            this.selected.stock = _sku.stock;

            this.selected_sku_index = _opt;
          }
        }
      }

      this.rentalCheckApply();
    },

    onSelectVariant(va, name, index) {
      // debugger;
      if (this.selected_sku_index.some((sku) => !sku)) {
        this.selected.sku = {};
        this.selected.price = this.form.price;
        this.selected.stock = this.form.stock;
        this.selected.rental_option = null;
        this.form.qty = 1;
      } else {
        let key = this.sku_options.findIndex((opt) => diff(this.selected_sku_index, opt).length === this.form.tier_variations.length);

        this.selected.sku = this.form.skus[key];
        this.selected.price = this.form.price;
        // this.selected.price = this.form.skus[key].price;
        // this.selected.price_day = this.form.skus[key].price_day;
        this.selected.stock = this.form.skus[key].stock;
        this.form.qty = 1;

        this.rentalCheckApply();

        function diff(arr1, arr2) {
          var ret = [] as any;
          for (var i = 0; i < arr1.length; i += 1) {
            if (arr2.indexOf(arr1[i]) > -1) {
              ret.push(arr1[i]);
            }
          }
          return ret;
        }
      }
    },

    onCheckValidate() {
      let valid = false;

      // sale_type = rent
      // rental type = one time, monthly
      // one time = rent period (start - end date)
      // monthly = start
      // start date less than end date

      // sku id
      if (Object.keys(this.selected.sku).length === 0 && this.selected.sku.constructor === Object) {
        return valid;
      }

      if (this.form.sales_type === "rent") {
        if (!this.selected.rental_type || !this.selected.rental_option) {
          return valid;
        } else {
          if (this.selected.rental_type === "one_time") {
            if (this.selected.end_date && this.selected.start_date) {
              let ed = new Date(this.selected.end_date);
              let sd = new Date(this.selected.start_date);
              if (sd.valueOf() > ed.valueOf()) {
                valid = false;
                return valid;
              }
              valid = true;
              return valid;
            } else {
              valid = false;
            }

            return valid;
          } else if (this.selected.rental_type === "monthly") {
            valid = !!this.selected.start_date;

            return valid;
          }
        }
      } else {
        valid = true;
        return valid;
      }
    },

    async onAddToCart() {
      let valid = this.onCheckValidate();
      if (!valid) {
        this.invalid = "Y";
      } else {
        this.invalid = "N";
        this.selected.qty = this.form.qty;
        const vm = this;
        const form = {
          sku_uuid: this.selected.sku.uuid,
          qty: this.selected.qty,
          sales_type: this.form.sales_type,
          rental_plan: this.form.sales_type === "rent" ? this.selected.rental_type : null,
          rental_option: this.form.sales_type === "rent" ? this.selected.rental_option : null,
          start_date: this.form.sales_type === "rent" ? this.selected.start_date : null,
          end_date: this.form.sales_type === "rent" ? this.selected.end_date : null,
          // start_date: this.form.sales_type === "rent" ? moment(this.selected.start_date).format("YYYY-MM-DD").toString() : null,
          // end_date: this.form.sales_type === "rent" ? moment(this.selected.end_date).format("YYYY-MM-DD").toString() : null,
        };
        try {
          let res = await this.cartService.postAddCartItem(form);

          if (res.code === 200) {
            vm.addToCartModal.data = res.data;
            await this.commonService
              .getImage(res.data.sku_image)
              .then((resimg) => {
                vm.addToCartModal.data.sku_image_src = resimg || "../../assets/no-image.jpg";
              })
              .catch((error) => {
                vm.addToCartModal.data.sku_image_src = "../../assets/no-image.jpg";
              });
            vm.addToCartModal.display = true;
            this.useCartStore.commit("cartAmount");
            this.getProductDetail();
          }
        } catch (error: any) {
          let msg = error.response.data?.message || "Has something error";
          this.toast.error(msg);
        }
      }
    },

    onRentalChange(e) {
      // this.selected.end_date = null;
    },

    rentalCheckApply() {
      const { is_daily_rental, is_monthly_rental, price, price_day } = this.selected.sku;

      this.options.rent.forEach((val) => {
        if (val.value === "day") val.constant = is_daily_rental != "Y" && !price_day;
        if (val.value === "month") val.constant = is_monthly_rental != "Y" && !price;
      });

      if (!!price_day && !price) {
        this.selected.price = price_day;
        this.selected.rental_option = "day";
        this.selected.suffixrental_option = suffixDay;
      } else if (!!price && !price_day) {
        this.selected.price = price;
        this.selected.rental_option = "month";
        this.selected.suffixrental_option = suffixMonth;
      }
    },

    onRentOptionChange({ value }) {
      const { price, price_day } = this.selected.sku;

      if (value === "day") {
        this.selected.price = price_day;
        this.selected.suffixrental_option = suffixDay;
      } else if (value === "month") {
        this.selected.price = price;
        this.selected.suffixrental_option = suffixMonth;
      } else {
        this.selected.price = this.form.price;
        this.selected.suffixrental_option = "";
      }
      // this.options.rent.forEach( val => {
      //     if( val.value === 'per_day' ) val.constant = is_daily_rental != 'Y';
      //     if( val.value === 'per_month' ) val.constant = is_monthly_rental != 'Y';
      // });
    },

    onSeeCart() {
      this.$router.push({ name: "cart", query: { sales_type: this.form.sales_type } });
    },
  },
});
</script>

<style>
#modalAddCart .p-dialog-header {
  text-align: center;
}
/* #modalAddCart */
.p-dialog .p-dialog-header {
  height: 48px !important;
  padding: 1rem !important;
  position: relative;
  box-shadow: unset;
  border-bottom: 0 solid !important;
  /* background: #fff !important; */
}
.badge-gradient-bg {
  max-width: 100px;
}
.p-galleria-mask {
  --maskbg: rgb(255 255 255 / 90%);
}
.p-galleria .p-galleria-close {
  color: #313232;
}
.p-galleria .p-galleria-close:hover {
  color: #000000;
}
</style>
