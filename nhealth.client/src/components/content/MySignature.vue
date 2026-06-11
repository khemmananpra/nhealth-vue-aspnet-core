<template>  
  <div class="d-flex w-100 flex-column gap-3">
    <div class="w-100 d-flex align-items-center" :style="{...(signatureStyle as any)}">
      <template v-if="!!signatureValue">
        <img :src="`data:image/png;base64,${signatureValue}`" style="width: 100%; height: 100%;" />
      </template>
      <template v-else> 
        <VueSignaturePad id="signature2" height="158px" ref="signatureRef" :options="signatureOptions" /> 
      </template>
    </div> 
    <div class="d-flex gap-3 mt-1 justify-content-center justify-content-sm-end">
      <button class="p-button p-component p-button-danger"  style="width: 70px" @click.prevent="handleClearSignatrue">{{$t('general.clear')}}</button>
      <button class="p-button p-component p-button-primary" style="width: 70px" @click.prevent="() => signatureValue = null" v-if="!!signatureValue">{{$t('general.edit')}}</button>
      <button class="p-button p-component p-button-primary" style="width: 70px" @click.prevent="handleSaveignatrue" v-else>{{$t('general.save')}}</button>
    </div>    
  </div>
 
</template>
  
<script setup lang="ts">
  import { onBeforeMount, ref } from "vue";
  import { VueSignaturePad } from "vue-signature-pad";
  const signatureValue = ref<string | null>(null);

  const props = defineProps({
    signature: { type: String, default: null }, 
  });
  
  const emit = defineEmits<{
    (e: "on:save", signature: any): void | Promise<void>;
    (e: "on:clear"): void | Promise<void>;
  }>();

  defineExpose({
    update,
    get,
  });
  
  const signatureRef = ref<any>(null);

  const signatureOptions:any = {
    penColor: "#0036FD",
  };
  
  const signatureStyle = {
    border:'1px solid #ced4da',
    borderRadius: '5px',
    minHeight: '158px',
  } as any; 
  
  onBeforeMount(() => {
    if (!!props.signature) {
      signatureValue.value = props.signature || null;
    }
  });
  
  function update( sign:any ){
    signatureValue.value = sign;
  }
  
  function get( ){
    return signatureValue.value;
  }

  function handleClearSignatrue() {
    signatureRef.value?.clearSignature();
    signatureValue.value = null;
    emit("on:clear");
  }

  function handleSaveignatrue() { 
    try {
      const s =  signatureRef.value?.saveSignature();
      const { isEmpty, data } = s || {};
      if (!isEmpty) {
        const regex = /data:.*base64,/;
        var removeBase64 = data.replace(regex, "");
        signatureValue.value = removeBase64;
        emit("on:save", signatureValue.value);
      } else {
        console.error("VueSignaturePad or saveSignature method is not available.");
        throw new Error("No data sign");
      }
    } catch (e) {
      emit("on:save", undefined);
      console.error(e);
    } 
  }

</script>

<style lang="scss">
.tag-role {
  display: flex;
  gap: 0.87rem;
  justify-content: flex-start;
  align-items: flex-start;
  padding-block: 2rem;
  border-radius: 5px;
  padding: 0.75rem 0.75rem;
  line-height: 1.4rem !important;
  min-height: 140px;
  border: 1px solid #ced4da;
}

.my-signatrue {
  .p-card-header{
    --my-signatrue-bg: #e0e1e2;
    background: var(--my-signatrue-bg);
    padding-inline: 1.25rem;
    padding-block: .425rem;
    border: 1px solid var(--my-signatrue-bg);
    color: #343a40; 
    border-top-right-radius: 6px;
    border-top-left-radius: 6px;
    gap: 0.5rem;
  }
  .p-button{
    min-width: 70px;
  }
}
</style>
  