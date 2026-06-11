<template>
  <div class="w-100 h-100 cart py-5 p-0">
    <!-- -->
    <div class="container-xl" v-if="itemAmount > 0">
      <router-link v-if="device.isMobile.value" :to="{ name: 'product-list' }" class="fw-bold text-primary">
        <span class="material-symbols-outlined"> arrow_back_ios </span> {{ $t("general.back.product") }}
      </router-link>
      <h2 class="mb-3 fw-bold mt-3 mb-0">{{ $t("general.cart") }}</h2>
      <div class="row">
        <div class="col-12 col-md-8">
          <NHealthTabs :tabs="tabs" :default-selected-tab="(selectTab as string)" @change:tab="onChangeTab" />
        </div>
      </div>
      <div class="row" v-if="form?.merchants?.length > 0 || form?.unavailable_items?.length > 0">
        <div class="col-12 col-md-8">
          <template v-if="device.isMobile.value">
            <div class="card bg-white border-0 p-3 mb-3">
              <div class="d-flex justify-content-between align-items-center">
                <h5 class="fw-bold">{{ $t("general.ship.to") }}</h5>
                <!-- <router-link :to="{ name: 'profile-info' }">
                  <span class="material-symbols-outlined me-2 text-primary">edit</span>
                </router-link> -->
                <!-- <a type="button" @click="onSelectAddress">
                  <span class="material-symbols-outlined me-2 text-primary">edit</span>
                </a> -->
              </div>
              <div class="mb-3">
                <h5><span class="material-symbols-outlined me-2">location_on</span>{{ form.delivery_address.renter_name }}</h5>
                <h6 class="text-muted" style="line-height: 1.5">{{ form.delivery_address.contract_name }}</h6>
                <h6 class="text-muted ms-4" style="line-height: 1.5">
                  {{ form.delivery_address.street_address }} {{ form.delivery_address.sub_district }}, {{ form.delivery_address.city }},
                  {{ form.delivery_address.state }}, {{ form.delivery_address.zip_code }}
                </h6>
              </div>
            </div>
          </template>
          <div>
            <template v-if="selectTab === 'rent'">
              <div class="card border-0 p-3 mb-3" v-if="!device.isMobile.value">
                <div class="row d-flex align-items-center">
                  <div class="col-5">
                    <p class="fs-6 text-muted mb-0">{{ $t("product") }}</p>
                  </div>
                  <div class="col-2">
                    <p class="fs-6 text-end text-muted mb-0">{{ $t("unit.price") }}</p>
                  </div>
                  <div class="col-1">
                    <p class="fs-6 text-center text-muted mb-0" style="white-space: nowrap">{{ $t("general.qty") }}</p>
                  </div>
                  <div class="col-2">
                    <p class="fs-6 text-center text-muted mb-0">{{ $t("approval.delivery.rental_plan") }}</p>
                  </div>
                  <div class="col-2 text-start">
                    <p class="fs-6 text-muted mb-0">{{ $t("general.price") }}</p>
                    <!-- <p class="mb-0">/ month</p> -->
                  </div>
                </div>
              </div>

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
                          <span class="text-primary mt-1 text-end text-lg-start">฿{{ merchant.total }}</span>
                        </div>
                      </div>
                    </div>
                  </template>
                  <template #content>
                    <template v-for="(item, i) in merchant.items" :key="i">
                      <Divider class="" />
                      <div class="row">
                        <div class="col-2">
                          <img class="w-100 mb-2 product-image" :src="item.sku_image_src" :alt="item.product_name" />
                        </div>

                        <!-- for mobile view -->
                        <template v-if="device.isMobile.value">
                          <div class="col-8">
                            <p class="mb-1" style="font-size: 16px; color: #222222">{{ item.product_name }}</p>
                            <p class="mb-1">{{ item.brand.brand_name_en }}</p>
                            <p class="mb-1">{{ item.product_options }}</p>
                            <div class="">
                              <h6 style="font-size: 16px; color: #222222" class="w-100">
                                ฿{{ item.unit_price }}
                                <span class="fs-6"> {{ !!item.rental_option ? `/ ${item.rental_option}` : "" }} </span>
                              </h6>
                            </div>

                            <p class="">{{ $t("general.qty") }} {{ item.qty }}</p>

                            <span class="badge-gradient-bg">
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
                            <p class="mb-0 mt-2">{{ $t("general.start") }}: <span v-dateFormat="item.start_date" /></p>
                            <p class="">
                              <span v-if="item.rental_plan === 'one_time'">">{{ $t("general.end") }}: <span v-dateFormat="item.end_date" /></span> ({{
                                item?.rental_period
                              }})
                            </p>

                            <h5 class="fw-bold text-primary">฿{{ item.price }}</h5>
                          </div>
                          <div class="col-2">
                            <div class="d-flex justify-content-end">
                              <Button class="p-button-link no-shadow p-0" @click="onEditCart(item)">
                                <span class="material-symbols-outlined text-primary">edit </span>
                              </Button>
                            </div>
                          </div>
                        </template>

                        <!-- for desktop view -->
                        <template v-else>
                          <div class="col-4">
                            <p class="mb-1 pe-2" style="font-size: 16px; color: #222222; overflow-wrap: anywhere">{{ item.product_name }}</p>
                            <p class="mb-1">{{ item.brand.brand_name_en }}</p>
                            <p class="mb-1">{{ item.product_options }}</p>
                          </div>
                          <div class="col-1 text-center d-flex align-items-center justify-content-end">
                            <div class="">
                              <h6 style="font-size: 16px; color: #222222" class="w-100 mb-0">฿{{ item.unit_price }}</h6>
                              <p style="color: #222222">{{ !!item.rental_option ? `/ ${item.rental_option}` : "" }}</p>
                            </div>
                          </div>
                          <div class="col-1 d-flex align-items-center">
                            <div class="w-100">
                              <p class="text-center">{{ item.qty }}</p>
                            </div>
                          </div>
                          <div class="col-2 text-center">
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
                              <p class="mb-0 mt-2">{{ $t("general.start") }}: <span v-dateFormat="item.start_date" /></p>
                              <p class="mb-0" v-if="item.rental_plan === 'one_time'">
                                {{ $t("general.end") }}: <span v-dateFormat="item.end_date" />
                              </p>
                              <p class="mb-0">({{ item?.rental_period }})</p>
                            </div>
                          </div>
                          <div class="col-2 d-flex justify-content-between align-items-center">
                            <div>
                              <h5 class="fw-bold text-primary">฿{{ item.price }}</h5>
                              <p class="text-center" style="color: #222222">{{ !!item.rental_option ? `/ ${item.rental_option}` : "" }}</p>
                            </div>
                            <Button class="p-button-link no-shadow" @click="onEditCart(item)">
                              <span class="material-symbols-outlined me-2 text-primary">edit </span>
                            </Button>
                          </div>
                        </template>
                      </div>
                      <div class="row">
                        <div class="col-8 offset-2">
                          <span class="fw-bold text-dark"> {{ $t("subtotal") }}</span>
                        </div>
                        <div class="col-2">
                          <div class="row">
                            <span class="fw-bold text-dark">฿{{ item.sub_total }}</span>
                          </div>
                        </div>
                      </div>
                    </template>
                  </template>
                </Card>
              </template>

              <!-- Unavailable Products -->
              <Card class="mb-3" v-if="form.unavailable_items.length > 0" contentClass="p-0">
                <template #title>
                  <span class="fw-bold text-dark">Unavailable Products</span>
                </template>
                <template #content>
                  <template v-for="(unitem, index) in form.unavailable_items" :key="index">
                    <Divider />
                    <div class="row">
                      <div class="col-2">
                        <img class="w-100 mb-2 product-image" :src="unitem.sku_image_src" :alt="unitem.product_name" style="opacity: 0.5" />
                      </div>
                      <template v-if="device.isMobile.value">
                        <div class="col-8">
                          <p style="font-size: 16px; color: #222222">{{ unitem.product_name }}</p>
                          <p class="fw-bold">{{ unitem.merchant_name }}</p>
                          <p>{{ unitem.brand.brand_name_en }}</p>
                          <p>{{ unitem.product_options }}</p>
                          <h6 style="font-size: 16px; color: #222222" class="w-100 mb-0">
                            ฿{{ unitem.unit_price }} <span class="fs-6">{{ !!unitem.rental_option ? `/ ${unitem.rental_option}` : "" }}</span>
                          </h6>
                          <span class="ms-2">
                            <Badge
                              class="p-badge-secondary rounded text-dark"
                              severity="secondary"
                              style="background: var(--gray-color)"
                              :value="unitem.status"
                            >
                            </Badge>
                          </span>
                          <p class="text-danger">{{ unitem.status_message }}</p>
                        </div>
                        <div class="col-2">
                          <Button v-if="unitem.action === 'edit'" class="p-button-link no-shadow" @click="onEditCart(unitem)">
                            <span class="material-symbols-outlined me-2 text-primary">edit </span>
                          </Button>
                          <Button
                            v-if="unitem.action === 'delete'"
                            class="p-button-link no-shadow"
                            @click="onDeleteProductCart(unitem.cart_item_uuid)"
                          >
                            <span class="material-symbols-outlined me-2 text-primary">delete </span>
                          </Button>
                        </div>
                      </template>
                      <template v-else>
                        <div class="col-4" style="opacity: 0.5">
                          <p class="pe-2" style="font-size: 16px; color: #222222; overflow-wrap: anywhere">{{ unitem.product_name }}</p>
                          <p class="fw-bold">{{ unitem.merchant_name }}</p>
                          <p>{{ unitem.brand.brand_name_en }}</p>
                          <p>{{ unitem.product_options }}</p>
                        </div>
                        <div class="col-1 text-center d-flex align-items-center justify-content-end" style="opacity: 0.5">
                          <div class="">
                            <h6 style="font-size: 16px; color: #222222" class="w-100 mb-0">฿{{ unitem.unit_price }}</h6>
                            <p>/ month</p>
                          </div>
                        </div>
                        <div class="col-2 d-flex justify-content-center align-items-center">
                          <div class="">
                            <span class="ms-2">
                              <Badge
                                class="p-badge-secondary rounded text-dark"
                                severity="secondary"
                                style="background: var(--gray-color)"
                                :value="unitem.status"
                              >
                              </Badge>
                            </span>
                          </div>
                        </div>
                        <div class="col-3 text-center d-flex justify-content-between align-items-center">
                          <div>
                            <p class="text-danger">{{ unitem.status_message }}</p>
                          </div>
                          <Button v-if="unitem.action === 'edit'" class="p-button-link no-shadow" @click="onEditCart(unitem)">
                            <span class="material-symbols-outlined me-2 text-primary">edit </span>
                          </Button>
                          <Button
                            v-if="unitem.action === 'delete'"
                            class="p-button-link no-shadow"
                            @click="onDeleteProductCart(unitem.cart_item_uuid)"
                          >
                            <span class="material-symbols-outlined me-2 text-primary">delete </span>
                          </Button>
                        </div>
                      </template>
                    </div>
                  </template>
                </template>
              </Card>
            </template>
            <!-- Sale Type === 'sale' -->
            <template v-if="selectTab === 'sale'">
              <div class="card border-0 p-3 mb-3" v-if="!device.isMobile.value">
                <div class="row d-flex align-items-center">
                  <div class="col-5"><p class="fs-6 text-muted mb-0">Product</p></div>
                  <div class="col-2"><p class="fs-6 text-end text-muted mb-0">Unit Price</p></div>
                  <div class="col-2"><p class="fs-6 text-end text-muted mb-0" style="white-space: nowrap">Quantity</p></div>
                  <!-- <div class="col-1">&nbsp;</div> -->
                  <div class="offset-1 col-2 text-end" style="padding-right: 58px">
                    <p class="fs-6 text-muted mb-0">Price</p>
                  </div>
                  <!-- <div class="col-1">&nbsp;</div> -->
                </div>
              </div>
              <template v-for="merchant in form.merchants" :key="merchant.uuid">
                <Card class="mb-3">
                  <template #title>
                    <div class="row">
                      <div class="col-6 col-lg-9 col-sm-8 col-xs-6">
                        <div class="h-100 d-flex align-items-center">
                          <span class="material-symbols-outlined me-2"> storefront </span>
                          <span class="fw-bold text-dark mt-1">{{ merchant.merchant_name }}</span>
                        </div>
                      </div>
                      <div class="col-6 col-lg-3 col-sm-4 col-xs-6 d-flex justify-content-end align-items-start">
                        <!-- <div class="row"> -->
                        <div class="d-inline-flex align-items-start">
                          <span class="text-primary m-0">฿{{ merchant.total }}</span>
                          <Button class="p-button-link no-shadow d-none d-lg-flex" style="visibility: hidden">
                            <span class="material-symbols-outlined m-0 text-primary">edit </span>
                          </Button>
                        </div>

                        <!-- </div> -->
                      </div>
                    </div>
                  </template>
                  <template #content>
                    <template v-for="(item, i) in merchant.items" :key="i">
                      <Divider class="" />
                      <div class="row">
                        <div class="col-2">
                          <img class="w-100 mb-2 product-image" :src="item.sku_image_src" :alt="item.product_name" />
                        </div>

                        <!-- for mobile view -->
                        <template v-if="device.isMobile.value">
                          <div class="col-8">
                            <p class="mb-1" style="font-size: 16px; color: #222222">{{ item.product_name }}</p>
                            <p class="mb-1">{{ item.brand.brand_name_en }}</p>
                            <p class="mb-1">{{ item.product_options }}</p>
                            <div class="">
                              <h6 style="font-size: 16px; color: #222222" class="w-100">฿{{ item.unit_price }}</h6>
                            </div>
                            <p class="">QTY {{ item.qty }}</p>
                            <h5 class="fw-bold text-primary">฿{{ item.price }}</h5>
                          </div>
                          <div class="col-2">
                            <div class="d-flex justify-content-end">
                              <Button class="p-button-link no-shadow p-0" @click="onEditCart(item)">
                                <span class="material-symbols-outlined text-primary">edit </span>
                              </Button>
                            </div>
                          </div>
                        </template>

                        <!-- for desktop view -->
                        <template v-else>
                          <div class="col-4">
                            <p class="mb-1 pe-2" style="font-size: 16px; color: #222222; overflow-wrap: anywhere">{{ item.product_name }}</p>
                            <p class="mb-1">{{ item.brand.brand_name_en }}</p>
                            <p class="mb-1">{{ item.product_options }}</p>
                          </div>
                          <div class="col-1 text-center d-flex align-items-center justify-content-end">
                            <div class="">
                              <h6 style="font-size: 16px; color: #222222" class="w-100 mb-0">฿{{ item.unit_price }}</h6>
                            </div>
                          </div>
                          <div class="col-2 d-flex align-items-center">
                            <h6 style="font-size: 16px; color: #222222" class="w-100 mb-0 text-end">{{ item.qty }}</h6>
                            <!-- <div class="w-100"></div> -->
                          </div>
                          <div class="col-3 d-flex justify-content-end align-items-center">
                            <div class="d-inline-flex align-items-center">
                              <h5 class="fw-bold text-primary m-0">฿{{ item.price }}</h5>
                              <Button class="p-button-link no-shadow" @click="onEditCart(item)">
                                <span class="material-symbols-outlined m-0 text-primary">edit </span>
                              </Button>
                            </div>
                          </div>
                        </template>
                      </div>
                    </template>
                  </template>
                </Card>
              </template>

              <!-- Unavailable Products -->
              <Card class="mb-3" v-if="form.unavailable_items.length > 0" contentClass="p-0">
                <template #title>
                  <span class="fw-bold text-dark">Unavailable Products</span>
                </template>
                <template #content>
                  <template v-for="(unitem, index) in form.unavailable_items" :key="index">
                    <Divider />
                    <div class="row">
                      <div class="col-2">
                        <img class="w-100 mb-2 product-image" :src="unitem.sku_image_src" :alt="unitem.product_name" style="opacity: 0.5" />
                      </div>
                      <template v-if="device.isMobile.value">
                        <div class="col-8">
                          <p style="font-size: 16px; color: #222222">{{ unitem.product_name }}</p>
                          <p class="fw-bold">{{ unitem.merchant_name }}</p>
                          <p>{{ unitem.brand.brand_name_en }}</p>
                          <p>{{ unitem.product_options }}</p>
                          <h6 style="font-size: 16px; color: #222222" class="w-100 mb-0">฿{{ unitem.unit_price }}</h6>
                          <span class="ms-2">
                            <Badge
                              class="p-badge-secondary rounded text-dark"
                              severity="secondary"
                              style="background: var(--gray-color)"
                              :value="unitem.status"
                            >
                            </Badge>
                          </span>
                          <p class="text-danger">{{ unitem.status_message }}</p>
                        </div>
                        <div class="col-2">
                          <Button v-if="unitem.action === 'edit'" class="p-button-link no-shadow" @click="onEditCart(unitem)">
                            <span class="material-symbols-outlined me-2 text-primary">edit </span>
                          </Button>
                          <Button
                            v-if="unitem.action === 'delete'"
                            class="p-button-link no-shadow"
                            @click="onDeleteProductCart(unitem.cart_item_uuid)"
                          >
                            <span class="material-symbols-outlined me-2 text-primary">delete </span>
                          </Button>
                        </div>
                      </template>
                      <template v-else>
                        <div class="col-4" style="opacity: 0.5">
                          <p class="pe-2" style="font-size: 16px; color: #222222; overflow-wrap: anywhere">{{ unitem.product_name }}</p>
                          <p class="fw-bold">{{ unitem.merchant_name }}</p>
                          <p>{{ unitem.brand.brand_name_en }}</p>
                          <p>{{ unitem.product_options }}</p>
                        </div>
                        <div class="col-1 text-center d-flex align-items-center justify-content-end" style="opacity: 0.5">
                          <div class="">
                            <h6 style="font-size: 16px; color: #222222" class="w-100 mb-0">฿{{ unitem.unit_price }}</h6>
                          </div>
                        </div>
                        <div class="col-2 d-flex justify-content-center align-items-center">
                          <div class="">
                            <span class="ms-2">
                              <Badge
                                class="p-badge-secondary rounded text-dark"
                                severity="secondary"
                                style="background: var(--gray-color)"
                                :value="unitem.status"
                              >
                              </Badge>
                            </span>
                          </div>
                        </div>
                        <div class="col-3 text-center d-flex justify-content-between align-items-center">
                          <div>
                            <p class="text-danger">{{ unitem.status_message }}</p>
                          </div>
                          <Button v-if="unitem.action === 'edit'" class="p-button-link no-shadow" @click="onEditCart(unitem)">
                            <span class="material-symbols-outlined me-2 text-primary">edit </span>
                          </Button>
                          <Button
                            v-if="unitem.action === 'delete'"
                            class="p-button-link no-shadow"
                            @click="onDeleteProductCart(unitem.cart_item_uuid)"
                          >
                            <span class="material-symbols-outlined me-2 text-primary">delete </span>
                          </Button>
                        </div>
                      </template>
                    </div>
                  </template>
                </template>
              </Card>
            </template>
          </div>
        </div>

        <!-- order summary -->
        <div class="col-md-4 col-12">
          <div class="card bg-white border-0 p-3">
            <template v-if="!device.isMobile.value">
              <div class="d-flex justify-content-between align-items-center">
                <h5 class="fw-bold">Ships To</h5>
                <!-- <a type="button" @click="onSelectAddress">
                  <span class="material-symbols-outlined me-2 text-primary">edit</span>
                </a> -->
              </div>
              <div class="mb-3 row">
                <div class="col-1 pe-0">
                  <span class="material-symbols-outlined text-end" style="line-height: 0">location_on</span>
                </div>
                <div class="col-11 ps-0">
                  <h6>{{ form.delivery_address.renter_name }}</h6>
                  <h6 class="text-muted" style="line-height: 1.5">{{ form.delivery_address.contract_name }}</h6>
                  <h6 class="text-muted" style="line-height: 1.5">
                    {{ form.delivery_address.street_address }} {{ form.delivery_address.sub_district }}, {{ form.delivery_address.city }},
                    {{ form.delivery_address.state }}, {{ form.delivery_address.zip_code }}
                  </h6>
                </div>
              </div>
            </template>
            <h4 class="fw-bold">Order Summary</h4>
            <template v-if="selectTab === 'rent'">
              <!-- <div class="d-flex justify-content-between align-items-center fs-5">
                <p class="fs-6 text-muted mb-1">Shipping fee</p>
                <p class="fs-6 mb-1">Free</p>
              </div> -->
              <div class="d-flex justify-content-between align-items-center fs-5">
                <!-- <p class="fs-6 text-muted">Subtotal ({{ form.order_summary.item_count }} products)</p> -->
                <span class="fs-5 mb-0">Subtotal</span>
                <span class="fs-5 text-primary">฿{{ form.order_summary.total_price }}</span>
              </div>
              <div class="d-flex justify-content-between align-items-center fs-5">
                <!-- <p class="fs-6 text-muted">Subtotal ({{ form.order_summary.item_count }} products)</p> -->
                <span class="fs-5 mb-0 fw-bold">Total</span>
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
              <!-- <div class="d-flex justify-content-between align-items-center fs-5 mb-3">
                <p class="fs-6 text-muted">Shipping fee</p>
                <p class="fs-6">Free</p>
              </div> -->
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
              <Button class="btn p-button-primary text-white no-shadow p-3" @click="onCheckout">
                Checkout ({{ form.order_summary.item_count }})
              </Button>
            </template>
            <template v-else>
              <div class="checkout-mobile">
                <div class="d-flex justify-content-between">
                  <div class="p-3" style="width: 90%">
                    <!-- <div class="text-dark mb-0 w-100">
                      <h4 class="mb-1 d-flex align-items-baseline fs-6" :class="[{'fw-bold':(selectTab === 'sale')}]">
                        <span class="text-drak fs-6">Total {{ (selectTab === 'rent' ? '/ Month' : '') }}</span>
                        <span class="text-primary fs-6 flex-grow-1 text-end" style="float: right" :class="[{'fw-bold':(selectTab === 'sale')}]">฿{{ form.order_summary.total_price }}</span>
                      </h4>
                    </div> -->
                    <div class="fw-bold text-dark mb-0 w-100">
                      <h4 class="fw-bold mb-0 d-flex align-items-baseline">
                        <span class="text-drak fw-bold fs-6">Total Amount</span>
                        <span class="text-primary fw-bold fs-6 flex-grow-1 text-end" style="float: right"
                          >฿{{ form.order_summary.grand_total_price }}</span
                        >
                      </h4>
                    </div>
                    <p class="mb-0">(VAT included)</p>
                  </div>
                  <div class="checkout-mobile-btn align-items-center text-white justify-content-center fs-6" @click="onCheckout">
                    Checkout ({{ form.order_summary.item_count }})
                  </div>
                </div>
              </div>
            </template>

            <div class="toast-badge p-2 my-3" v-if="tcModal?.accept === 'N'">
              <p class="mb-0">
                <span class="material-symbols-outlined mt-2 me-1 text-warning"> warning </span>
                New contract update. Review before checkout.
                <Button class="p-button-link no-shadow fs-sm" @click="getContractRenter"> View Contract </Button>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="loadTab && form?.merchants?.length === 0">
        <div class="row">
          <div class="col-md-4 col-12"></div>
          <div class="col-md-4 col-12">
            <div class="card border-0 p-3 mb-3 d-flex align-items-center justify-content-end">
              <h1><span class="material-symbols-outlined me-2 text-" style="font-size: 58px; color: #1659d4">add_shopping_cart</span></h1>
              <p class="text-muted fs-5">No product</p>
              <div class="d-grid gap-2">
                <Button label="Explore More Products" class="p-button p-component fw-bold" @click="gotoRenter" />
              </div>
            </div>
          </div>
          <div class="col-4"></div>
        </div>
      </div>
    </div>

    <div class="container-xl" v-if="itemAmount === 0">
      <div class="row">
        <div class="col-md-4 col-12"></div>
        <div class="col-md-4 col-12">
          <div class="card border-0 p-3 mb-3 d-flex align-items-center justify-content-end">
            <h1><span class="material-symbols-outlined me-2 text-" style="font-size: 58px; color: #1659d4">add_shopping_cart</span></h1>
            <p class="text-muted fs-5">No product in cart</p>
            <div class="d-grid gap-2">
              <Button label="Explore More Products" class="p-button p-component fw-bold" @click="gotoRenter" />
            </div>
          </div>
        </div>
        <div class="col-4"></div>
      </div>
    </div>

    <Dialog id="modalT&C" v-model:visible="tcModal.display" modal header="Medical Equipment Lease Agreement" :style="{ width: '85vw' }">
      <p v-html="tcModal.data.detail"></p>
      <div class="mb-3">
        <Checkbox v-model="tcModal.data.accept" :binary="true" />
        <span class="ms-2 fs-6"> I agree to the terms and conditions of the contract agreement</span>
      </div>
      <div class="d-grid gap-2">
        <Button label="Accept" class="p-button p-component" @click="onAcceptTC" :disabled="!tcModal.data?.accept" />
      </div>
    </Dialog>

    <!-- Edit Product handle -->
    <Dialog
      id="modalEditProduct"
      v-model:visible="editModal.display"
      modal
      header="Edit Product"
      :style="{ width: `${device.isMobile.value ? '95vw' : '65vw'}` }"
    >
      <div class="p-3">
        <div class="row">
          <div class="col-12 col-md-5 d-flex align-self-center justify-content-center">
            <img class="w-100 mb-2 product-image" :src="editModal.data.sku_image_src" :alt="editModal.data.product_name" />
          </div>
          <div class="col-12 col-md-7">
            <h5 class="fw-bold" style="overflow-wrap: break-word">
              {{ editModal.data.product_name }}
            </h5>
            <Badge
              value="OUT OF STOCK"
              style="line-height: 1.6rem"
              class="rounded-1 mb-3"
              severity="danger"
              v-if="selected.available_stock === 0"
            ></Badge>
            <p class="text-success fw-bold" v-else>Available: {{ selected.available_stock || editModal.data.available_stock }}</p>

            <!-- <p class="text-success fw-bold">Available: {{ selected.available_stock || editModal.data.available_stock }}</p> -->
            <div class="price p-3" style="background: #f5f5f5; border-radius: 8px">
              <!-- <h4 class="fw-bold mb-0">฿{{ selected.price }} / Month</h4> -->
              <h4 class="fw-bold mb-0">฿{{ selected.price }} <span v-if="editModal.data.sales_type == 'rent'">/ Month</span></h4>
            </div>
            <!-- variant -->
            <div
              class="row my-4 d-flex align-items-md-center align-items-top"
              v-for="va in editModal.data.tier_variations"
              :key="va.index"
              id="row_variation"
            >
              <div class="col-12 col-md-3">
                <p class="fw-semibold text-muted mb-0">{{ va.name }}</p>
              </div>
              <div class="col-12 col-md-9">
                <!-- <template v-if="selected.available_stock === 0">
                  <SelectButton class="product-variant product-disabled" :options="va.options" aria-labelledby="basic" disabled />
                </template>
                <template v-else> -->
                <SelectButton
                  class="product-variant d-flex flex-wrap"
                  v-model="selected_sku_index[va.index]"
                  :options="va.options"
                  aria-labelledby="basic"
                  @click="onSelectVariant(va, editModal.data)"
                />
                <!-- </template> -->
              </div>
            </div>
            <!-- fixed element -->
            <div class="row my-4 d-flex align-items-md-center align-items-top">
              <div class="col-12 col-md-3">
                <p class="fw-semibold text-muted mb-0">Quantity</p>
              </div>
              <div class="col-12 col-md-9">
                <InputNumber
                  v-model="editModal.data.qty"
                  inputId="horizontal-buttons"
                  :step="1"
                  :min="1"
                  :max="selected.available_stock"
                  showButtons
                  class="product-qty"
                  buttonLayout="horizontal"
                  incrementButtonIcon="pi pi-plus"
                  decrementButtonIcon="pi pi-minus"
                  :disabled="selected.available_stock === 0"
                  style="width: 50px"
                />
              </div>
            </div>
            <template v-if="editModal.data.sales_type === 'rent'">
              <div class="row my-4 d-flex align-items-md-center align-items-top">
                <div class="col-12 col-md-3"><p class="fw-semibold text-muted mb-0">Rental Type</p></div>
                <div class="col-12 col-md-9">
                  <template v-if="selected.available_stock === 0">
                    <SelectButton
                      class="product-variant product-disabled"
                      v-model="editModal.data.rental_plan"
                      :options="options.rental_type"
                      optionLabel="name"
                      optionValue="value"
                      optionDisabled="constant"
                      aria-labelledby="basic"
                      disabled
                    />
                  </template>
                  <template v-else>
                    <SelectButton
                      class="product-variant"
                      v-model="editModal.data.rental_plan"
                      :options="options.rental_type"
                      aria-labelledby="basic"
                      optionLabel="name"
                      optionValue="value"
                      optionDisabled="constant"
                    />
                  </template>
                </div>
              </div>
              <div class="row my-4 d-flex align-items-md-center align-items-top">
                <div class="col-3"><p class="fw-semibold text-muted mb-0">Rent</p></div>
                <div class="col-9">
                  <template v-if="selected.available_stock === 0">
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
                      v-model="editModal.data.rental_option"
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
              <div class="row my-4 d-flex align-items-md-center align-items-top">
                <div class="col-12 col-md-3"><p class="fw-semibold text-muted mb-0">Rental Period</p></div>
                <div class="col-12 col-md-9 d-flex justify-content-start">
                  <div class="row">
                    <div class="col-12 col-md-6 my-4 mb-2 m-md-0">
                      <span class="p-float-label me-md-2">
                        <Calendar
                          dateFormat="dd/mm/yy"
                          class="product-date"
                          v-model="editModal.data.start_date"
                          inputId="start_date"
                          showIcon
                          :disabled="selected.available_stock === 0"
                        />
                        <!-- <label for="start_date" v-if="!device.isMobile.value">Start Date</label> -->
                        <label for="start_date">Start Date</label>
                      </span>
                    </div>
                    <div class="col-12 col-md-6 my-4 mb-2 m-md-0">
                      <span class="p-float-label">
                        <Calendar
                          dateFormat="dd/mm/yy"
                          class="product-date"
                          v-model="editModal.data.end_date"
                          inputId="end_date"
                          :minDate="new Date(editModal.data.start_date)"
                          showIcon
                          :disabled="editModal.data.rental_plan === 'monthly' || selected.available_stock === 0"
                        />
                        <!-- <label for="end_date" v-if="!device.isMobile.value">End Date</label> -->
                        <label for="end_date">End Date</label>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="row my-4">
                <div class="col-12">
                  <div class="toast-badge p-2" v-if="editModal.data?.invalid === 'Y'">
                    <p class="mb-0">
                      <span class="material-symbols-outlined mt-2 me-1 text-warning"> warning </span>
                      Please select the option<span v-if="editModal.data.sales_type === 'rent'">, rental type, rental option and rental period </span>
                      before adding the product to the cart.
                    </p>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </div>
        <div class="row">
          <div class="col-6 d-grid gap-2">
            <Button
              :disabled="selected.available_stock === 0"
              label="Delete"
              class="p-button p-component p-button-outlined me-2 fw-bold"
              @click="onDeleteProductCart(editModal.data.cart_item_uuid)"
            />
          </div>
          <div class="col-6 d-grid gap-2">
            <Button
              :disabled="selected.available_stock === 0"
              label="Save Change"
              class="p-button p-component fw-bold no-shadow"
              @click="onSaveChangeCart(editModal.data)"
            />
          </div>
        </div>
      </div>
    </Dialog>

    <!-- Confiem Delete Product -->
    <Dialog
      id="modalDeleteProduct"
      v-model:visible="deleteModal.display"
      modal
      :style="{ width: `${device.isMobile.value ? '95vw' : '25vw'}` }"
      :closable="false"
      :showHeader="false"
    >
      <div class="text-center w-100">
        <h1><span class="material-symbols-outlined me-2 text-warning" style="font-size: 46px">warning</span></h1>
        <h3 class="text-dark fw-bold">Are you sure to delete?</h3>
        <p class="mb-4">Once you delete a product, you can’t undo it!</p>
        <div class="d-grid gap-2 mb-2">
          <Button label="Delete" class="p-button p-component fw-bold me-2 fw-bold" @click="onConfirmDelete(deleteModal.data)" />
        </div>
        <div class="d-grid gap-2">
          <Button label="Cancel" class="p-button p-component p-button-outlined" @click="onCloseDeleteDlg" />
        </div>
      </div>
    </Dialog>

    <!-- Fail Message handle show -->
    <Dialog
      id="modalCheckoutFail"
      v-model:visible="failModal.display"
      modal
      :style="{ width: `${device.isMobile.value ? '95vw' : '25vw'}` }"
      :closable="false"
      :showHeader="false"
    >
      <div class="text-center w-100">
        <h1><span class="material-symbols-outlined me-2 text-warning" style="font-size: 46px">warning</span></h1>
        <h3 class="text-dark fw-bold">{{ failModal.header }}</h3>
        <p class="mb-4">{{ failModal.message }}</p>
        <div class="d-grid gap-2 mb-2">
          <Button label="OK" class="p-button p-component fw-bold me-2 fw-bold" @click="failModal.display = false" />
        </div>
      </div>
    </Dialog>

    <!-- Delivery Address List -->
    <Dialog
      v-model:visible="deliveryAddressModal.display"
      :modal="true"
      position="top"
      :draggable="false"
      :closable="false"
      :style="{ width: `${device.isMobile.value ? '95vw' : '50vw'}` }"
      @hide="onHideList"
    >
      <template #header>
        <div class="col-12 px-2 px-md-5">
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

    <!-- Delivery Address Add -->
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
  </div>
</template>

<script lang="ts">
import { useCartService } from "@/services/cart.service";
import { useDeliveryAddressService } from "@/services/delivery-address.service";
import { useCommonService } from "@/services/common.service";
import { useNotification } from "@/stores/notification.store";
import { useContractRenterService } from "@/services/contractRenter.service";
import { toastMsg } from "@/utils";
import { useDevice } from "@/stores/device.store";
import { useCartStore } from "@/stores/cart.store";
import NHealthTabs from "@/components/layout/NHealthTabs.vue";
import moment from "moment";
import DeliveryAddressList from "@/components/content/delivery-address/DeliveryAddressList.vue";
import DeliveryAddressAdd from "@/components/content/delivery-address/DeliveryAddressAdd.vue";

const suffixDay = "/ Day";
const suffixMonth = "/ Month";
export default {
  components: { NHealthTabs, DeliveryAddressList, DeliveryAddressAdd },
  setup: () => ({
    cartService: useCartService(),
    commonService: useCommonService(),
    notification: useNotification(),
    contractRenterService: useContractRenterService(),
    toast: toastMsg(),
    device: useDevice(),
    deliveryAddrService: useDeliveryAddressService(),
    useCartStore,
  }),
  data() {
    return {
      form: {} as any,
      editModal: { display: false, data: null } as any,
      deleteModal: { display: false, data: null },
      tcModal: { display: false, data: {} as any, accept: "" },
      failModal: { display: false, header: "", message: "" },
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
      selected_sku_index: [],
      selected: { sku: {} } as any,
      sku_options: [],
      active_tab: {
        rent: true,
        sale: false,
      },
      tabs: [
        { key: "rent", label: "Rent" },
        { key: "sale", label: "Sale" },
      ],
      selectTab: this.$route.query?.sales_type || "rent",
      loadTab: false,
      formDeliveryAddress: [],
      deliveryAddressChoose: undefined,
      deliveryAddressDefault: null,
      deliveryAddressModal: { display: false, data: null },
      addDeliveryAddressModal: { display: false, data: null },
    };
  },
  computed: {
    itemAmount() {
      return this.useCartStore.state.cart_amount;
    },
  },
  async mounted() {
    await this.getProductDetail();
    await this.getContractRenter();

    await this.searchDeliveryAddress();
  },
  methods: {
    async getContractRenter() {
      if (this.form.has_new_contract) {
        let res = await this.contractRenterService.getLastContractRenter();
        this.tcModal.display = true;
        this.tcModal.data = res.data;
        this.tcModal.accept = "N";
      }
    },
    async onAcceptTC() {
      let param = { uuid: this.tcModal.data.uuid };
      await this.contractRenterService.postContractRenter(param);
      this.tcModal.display = false;
      this.tcModal.data = {};
      this.tcModal.accept = "Y";
    },
    async getProductDetail() {
      let criteria = { sales_type: this.selectTab };
      let _res = await this.cartService.getList(criteria);

      this.form = _res.data;
      this.loadTab = true;
      await this.getImageSKU();
    },
    async getImageSKU() {
      for (let item of this.form.merchants) {
        //merchants
        for (let image of item.items) {
          let img = "../assets/no-image.jpg";
          image.sku_image_src = img;

          this.commonService
            .getImage(image.sku_image)
            .then((res) => {
              img = res;
              image.sku_image_src = img;
            })
            .catch((error) => {
              image.sku_image_src = img;
            });
        }
      }

      for (let item of this.form.unavailable_items) {
        let img = "../assets/no-image.jpg";
        item.sku_image_src = img;

        this.commonService
          .getImage(item.sku_image)
          .then((res) => {
            img = res;
            item.sku_image_src = img;
          })
          .catch((error) => {
            item.sku_image_src = img;
          });
      }
    },
    async onEditCart(data) {
      let _sku = {} as any;
      let res = await this.cartService.getCartItem(data.cart_item_uuid);
      this.prepareSkuOptions(res.data);

      this.editModal.display = true;
      this.editModal.data = { ...res.data, ...data };

      this.editModal.data.start_date = new Date(data.start_date);
      this.editModal.data.end_date = data.end_date ? new Date(data.end_date) : null;

      for (let i in res.data.skus) {
        if (res.data.skus[i].uuid === data.sku_uuid) {
          _sku = res.data.skus[i];
          let _opt = JSON.parse(JSON.stringify(this.sku_options[i]));
          this.selected.sku = _sku;
          this.selected.price = _sku.price;
          this.selected.available_stock = _sku.stock;
          this.selected_sku_index = _opt;
        }
      }

      this.rentalCheckApply();
    },
    prepareSkuOptions(data) {
      let sku = data.skus;

      let option = sku.map((_opt) => {
        let opt = [];
        for (let t in data.tier_variations) {
          let i = parseInt(t) + 1;

          opt[t] = _opt[`option_value${i}`];
        }
        return opt;
      });

      this.sku_options = option;
    },
    async onCheckout() {
      try {
        const criteria = { sales_type: this.selectTab };
        let res = await this.cartService.checkoutCart(criteria);
        if (res.data.code === 200) {
          this.$router.push({ name: "checkout", query: { sales_type: this.selectTab } });
        } else {
          // 507 new contract
          // 409 insufficant
          // 410 outofstock 411 deleted
        }
      } catch (error: any) {
        let code = error?.response?.data.code;
        if (code === 507) {
          this.failModal.display = true;
          this.failModal.header = error?.response?.data.message;
          this.failModal.message = "";
        } else if (code === 409 || code === 410 || code === 411 || code === 501) {
          this.failModal.display = true;
          this.failModal.header = "Some products are unavailable";
          this.failModal.message = "Please remove them or check the stock quantity again. Thank you!";
          this.getProductDetail();
        }
      }
    },
    async onDeleteProductCart(uuid) {
      let id = { uuids: [uuid] };
      this.editModal.display = false;
      this.deleteModal.display = true;
      this.deleteModal.data = id;
    },
    async onConfirmDelete(data) {
      await this.cartService.deleteCart(data);
      this.useCartStore.commit("cartAmount");
      this.getProductDetail();
      this.toast.success("Delete Success");
      this.onCloseDeleteDlg();
    },
    onCloseDeleteDlg() {
      this.deleteModal.display = false;
      this.deleteModal.data = {};
    },
    gotoRenter() {
      this.$router.push({ name: "renter-home" });
    },
    onSelectVariant(variant, data) {
      if (this.selected_sku_index.every((sku) => !sku)) {
        this.selected.sku = {};
        this.selected.price = data.price;
        this.selected.available_stock = data.available_stock;
        data.qty = 1;
      } else {
        let key = this.sku_options.findIndex((opt) => diff(opt, this.selected_sku_index).length === data.tier_variations.length);

        this.selected.sku = data.skus[key];
        this.selected.price = data.skus[key].price;
        this.selected.available_stock = data.skus[key].stock;
        data.qty = 1;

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

    onCheckValidate(data) {
      let valid = false;

      // sale_type = rent
      // rental type = one time, monthly
      // one time = rent period (start - end date)
      // monthly = start

      // sku id
      if (Object.keys(this.selected.sku).length === 0 && this.selected.sku.constructor === Object) {
        return valid;
      }

      if (data.sales_type === "rent") {
        if (!data.rental_plan) {
          return valid;
        } else if (!data.rental_option) {
          return valid;
        } else {
          if (data.rental_plan === "one_time") {
            valid = !(!data.end_date || !data.start_date);

            return valid;
          } else if (data.rental_plan === "monthly") {
            // valid = !!data.start_date;

            return valid;
          }
        }
      } else {
        valid = true;
        return valid;
      }
    },

    async onSaveChangeCart(data) {
      let valid = this.onCheckValidate(data);

      if (!valid) {
        data.invalid = "Y";
      } else {
        data.invalid = "N";
        data.qty = data.qty;

        const form = {
          cart_item_uuid: data.cart_item_uuid,
          sku_uuid: this.selected.sku.uuid,
          qty: data.qty,
          sales_type: data.sales_type,
          rental_plan: data.rental_plan,
          rental_option: data.rental_option,
          start_date: data.sales_type === "rent" ? data.start_date : null,
          end_date: data.sales_type === "rent" ? data.end_date : null,
          // start_date: data.sales_type === "rent" ? moment(data.start_date).format("YYYY-MM-DD").toString() : null,
          // end_date: data.sales_type === "rent" ? moment(data.end_date).format("YYYY-MM-DD").toString() : null,
        };

        try {
          let res = await this.cartService.putCartItem(form);

          if (res.code === 200) {
            this.editModal.display = false;
            this.editModal.data = {};
            this.useCartStore.commit("cartAmount");
          }
        } catch (error: any) {
          let msg = error?.response?.data?.message || "Error";
          this.toast.error(msg);
        }

        this.getProductDetail();
      }
    },

    async onChangeTab(key: string) {
      this.form = {};
      this.loadTab = false;
      this.$nextTick(async () => {
        this.selectTab = key;
        await this.getProductDetail();

        await this.searchDeliveryAddress();
      });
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
  },
};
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
