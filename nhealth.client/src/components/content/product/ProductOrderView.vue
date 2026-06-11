<template>
  <div class="container-xl container-fluid">
    <template v-for="(merchant, index) in products" :key="merchant.uuid">
      <div class="row">
        <div class="col">
          <h6 class="fw-bold text-dark">
            <span class="material-symbols-outlined me-2"> storefront </span>{{ merchant.merchant_name || merchant.customer_name }}
          </h6>
          <div class="card p-4 my-3" style="border: 1px solid #dbdbdb" v-for="item in merchant.items" :key="item.uuid">
            <div class="row">
              <div class="col-12 col-md-2 d-flex justify-content-center">
                <img class="w-100 mb-2 product-image" :src="item.sku_image_src" :alt="item.product_name" />
              </div>
              <div class="col-12 col-md-10">
                <h6 class="text-dark">{{ item.product_name }}</h6>
                <p class="text-muted mb-2">{{ item.brand.brand_name_en }}</p>
                <p class="text-muted">{{ item.product_options }}</p>
                <div class="row">
                  <div class="col-5 col-md-3">
                    <p class="text-muted fw-bold">{{ $t("unit.price") }}</p>
                    <p class="text-dark mb-0">฿{{ item.unit_price }}</p>
                    <p v-if="item.sales_type === 'rent'">/ {{ item.rental_option }}</p>
                  </div>
                  <div class="col-7 col-md-3">
                    <p class="text-muted fw-bold">{{ $t("general.qty") }}</p>
                    <p class="">{{ item.order_qty }}</p>
                  </div>
                  <div class="col-5 col-md-3">
                    <p class="text-muted fw-bold">{{ $t("total.price") }}</p>
                    <h6 class="fw-bold text-dark">฿{{ item.price }}</h6>
                  </div>
                  <div class="col-7 col-md-3">
                    <template v-if="item.sales_type === 'rent'">
                      <p class="text-muted fw-bold">{{ $t("approval.delivery.rental_plan") }}</p>
                      <p>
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
                      </p>
                      <p class="mb-0">
                        <span v-dateFormat="item.start_date" />
                        <span v-if="item.rental_plan === 'monthly'"> (recurring)</span>
                        <template v-if="item.rental_plan === 'one_time'"> - <span v-dateFormat="item.end_date" /> </template>
                      </p>
                      <p>
                        <span> ({{ item.rental_period }})</span>
                      </p>
                    </template>
                  </div>
                </div>
                <Divider />
                <div class="d-flex justify-content-between">
                  <product-status :status="item.status" :lessor="lessor" />
                  <div>
                    <!-- <Button class="p-button-outlined me-2" label="See Invoice" @click="seeInvoiceFn" /> -->
                    <!-- <Button class="p-button no-shadow" label="Request for Return" v-if="returnFn" @click="returnFn" /> -->
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Divider v-if="index + 1 !== products.length" />
    </template>
  </div>
</template>

<script lang="ts">
import { useCommonService } from "@/services/common.service";
export default {
  props: {
    merchants: Array,
    seeInvoiceFn: { type: Function },
    returnFn: { type: Function },
    lessor: { type: Boolean, default: false },
  },
  setup: () => ({
    commonService: useCommonService(),
  }),
  computed: {
    products() {
      return this.merchants;
    },
  },
  mounted() {
    this.getImage();
  },
  methods: {
    getImage() {
      for (let item of this.products) {
        for (let image of item.items) {
          let img = "../../../assets/no-image.jpg";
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
  },
};
</script>

<style></style>
