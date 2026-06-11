<template>
  <div class="regis-app container" style="min-height: 65.5vh;">
    <div class="rows p-4">
      <Steps :model="items" :readonly="true" aria-label="Form Steps" class="px-2">
        <template #item="{ item }">
          <div class="steps-box">
            <a href="#" @click="gotoPage(item.to)" class="steps-content" :style="{zIndex : item.index }">
              <!-- <i :class="item.icon" style="font-size: 2rem"></i> -->
              <span class="material-symbols-outlined mb-1">{{ item.icon }}</span>
              <span class="d-none d-md-block d-sm-none">{{ item.label }}</span>
            </a>
          </div>
        </template>
      </Steps>
    </div>

    <router-view v-slot="{ Component }" :formBody="formObject" @prevPage="prevPage($event)" @nextPage="nextPage($event)" @complete="complete">
      <keep-alive>
        <component :is="Component" />
      </keep-alive>
    </router-view>
  </div>
</template>

<script lang="ts">
import { toastMsg } from "@/utils";

export default {
  setup() {
    const emptyCriteria = {
      // hospital_code : "",
      hospital_name: null,
      street_address: null,
      city: null,
      state: null,
      sub_district: null,
      zip_code: null,
      tel_no: null,
      email: null,
      password: null,
      confirm_password: null,
    };
    const formObject = { ...emptyCriteria };

    return {
      formObject,
      emptyCriteria,
      toast: toastMsg()
    };
  },
  computed: {
    items: {
      get() {
        return [
          {
            index: 2,
            icon: "medical_information",
            label: this.$t("register.account"),
            to: { name: 'register-hospital-account' }
          },
          {
            index: 1,
            icon: "info",
            label: this.$t("register.detail"),
            to: { name: 'register-hospital-detail' }
          },
        ];
      },
      set(newValue) {
        this.items = newValue;
      },
    },
  },
  beforeMount() {
    //localStorage.clear();
  },
  methods: {
    nextPage(event: any) {
      for (let field in event.formBody) {
        this.formObject[field] = event.formBody[field];
      }
      this.$router.push(this.items[event.pageIndex + 1].to);
    },
    prevPage(event: any) {
      this.$router.push(this.items[event.pageIndex - 1].to);
    },
    gotoPage(link: any) {
      this.$router.push(link);
    },
    async complete() {
      Object.assign(this.formObject, this.Emptyentity);
      this.toast.success("Hospital register success.");
      this.$router.go(0);
      // this.$router.push({ path: '/register/register-hospital' }).then(()=> this.$router.go());
    },
  },
};
</script>

<style lang="scss">
.regis-app {
  .p-inputtext {
    font-size: 16px;
    font-weight: 400;
    color: #222222;
    border-radius: var(--border-radius) !important;
    padding: 8px 16px 8px 16px;
  }
  .p-steps {
    .p-steps-list {
      min-height: 40px;
      overflow: auto;
      padding: 20px 0px;
      .steps-box {
        position: relative;
        width: 100%;
        .steps-content {
          position: relative;
          display: flex;
          gap: 10px;
          //background-color: var(--primary-color);
          background-color: var(--light-color);
          z-index: 1;
          //border:1px solid  var(--primary-color);
          border-radius: 4px;
          width: 100%;
          position: relative;
          height: 100%;
          align-items: center;
          justify-content: center;
          font-size: clamp(12px, 16px, 1.3rem);
          font-weight: 600;
          color: rgb(199 216 242);
          transition: all 0.6s cubic-bezier(0.4, 0, 1, 1);
          span.material-symbols-outlined {
            font-size: clamp(1rem, 24px, 4rem) !important;
          }
        } 
      }
      .p-steps-item {
          position: relative;
          display: flex;
          justify-content: center;
          flex: 1 1 auto;
      }
      .p-steps-item:before {
        content: unset;
      }
 
      .p-steps-item:first-child .steps-content{

          border-top-right-radius: 0px;
          border-bottom-right-radius: 0px;
      }
      .p-steps-item:last-child .steps-content{
          border-top-left-radius: 0px;
          border-bottom-left-radius: 0px;
      }
 
      .p-steps-current .steps-content{
        background-color: var(--primary-color);
      }
      .p-steps-item:nth-last-child(2) .steps-content::after{
        content: '';
        position: absolute;
        right: 0;
        width: 0;
        height: 0;
        border-top: 20px solid var(--primary-color);
        border-left: 10px solid var(--light-color);
        border-bottom: 20px solid var(--primary-color);
        transition: all 0.6s cubic-bezier(0.4, 0, 1, 1);
      } 
      
      .p-steps-item:nth-last-child(2).p-steps-current .steps-content::after{

        border-top: 20px solid  var(--light-color);
        border-left: 10px solid var(--primary-color);
        border-bottom: 20px solid  var(--light-color);         
        transition: all 0.6s cubic-bezier(0.4, 0, 1, 1);
      }
      
      .p-disabled, .p-component:disabled {
        opacity: 1;
      }
    }
  }
}
.swal2-shown{
  padding-right: 0px !important;
}
</style>
