<template>  
<div :class="`w-100 d-flex align-items-center position-relative p-component signature-content ${!view ? 'hover-click' : ''} ${className}`" >
    <template v-if="!!signatureValue">
        <img :src="`data:image/png;base64,${signatureValue}`" class="img-signture" />
    </template>
    <template v-else>
        <span class="signature-content-empty">Empty Signature</span>
    </template>
    <div class="signature-placeholder" @click.prevent="isModalVisible = true" v-if="!view" >
        <span class="">Click to sign</span>
    </div>
</div> 
<Dialog 
  :visible.sync="isModalVisible" 
  :draggable="false"
  :style="{ width: '30vw', marginTop: '60px' }"
  :breakpoints="{ '1199px': '60vw', '575px': '90vw' }"
  :header="$t('user.signature')"
  @update:visible="(e:any) => isModalVisible = e "
  position="top"
  modal
>
    <transition name="bounce" appear>
        <div class="container-xl container-fluid service-request-form-layout" v-if="isModalVisible">
          <Signature ref="signatrueRef" @on:save="(sign:any) => handleSignatrue(sign)" :signature="signatureValue || ''" />
        </div>
    </transition>
</Dialog> 
</template>
  
<script setup lang="ts">
  import { onBeforeMount, ref } from "vue";
  import Signature from "@/components/content/MySignature.vue";
  const signatureValue = ref<string | null>(null);
  
  const signatrueRef = ref<typeof Signature | null>(null);
  const props = defineProps({
    signature: { type: String, default: null }, 
    view: { type: Boolean, default: false }, 
    className: { type: String, default: ""}
  });
  
  const emit = defineEmits<{
    (e: "on:save", signature: any): void | Promise<void>;
    (e: "on:clear"): void | Promise<void>;
  }>();
  
  const isModalVisible = ref<boolean>(false);

  onBeforeMount(() => {
    if (!!props.signature) {
      signatureValue.value = props.signature || null;
    }
  });
  
  function handleSignatrue(sign:any) {
    isModalVisible.value = false;
    signatureValue.value = sign;

    emit("on:save", signatureValue.value); 
  }

</script>

<style lang="scss">
.signature-content {
    border:1px solid #ced4da;
    border-radius: 5px;
    min-height: 158px;
    max-height: 158px;
    position: relative;
    font-size: clamp(12px, 1.4vw, 3rem) !important;
    font-weight: 700 !important;
    letter-spacing: 0.245541rem;
    color: #bdbdbd;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #fff;
    .signature-content-empty {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    
    .img-signture {
        // position: absolute;
        // top: 0;
        // left: 25%;
        // min-width:525px;
        width: 100%;
        // height: 100%;
        min-height: 158px;
        max-height: 158px;
    }
}
  
.signature-content.hover-click:hover {
    border:2px solid #ced4da;
    .signature-content-empty {
        height: 0px;
        display: none !important;
    }
}
  
.signature-placeholder { 
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: opacity 1s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: clamp(12px, 1.4vw, 3rem);
    font-weight: 700;
    letter-spacing: 0.245541rem;
    color: #cacaca;
    cursor: pointer;
    background-color: #818181f0;
    border-radius: 4px;
    border: 2px solid #818181f0;
}
  
.signature-placeholder:hover { 
  opacity: 1;
}
</style>
  