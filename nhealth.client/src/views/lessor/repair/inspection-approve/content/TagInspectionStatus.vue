<template>
    <div class="tag-status-insp">
      <Tag :severity="colorInspStatus" :value="snakeCaseToCapitalCase( status || $t('repair.text.inspection_not_yet') )" />
    </div>
</template>
  
<script setup lang="ts">
import { snakeCaseToCapitalCase } from '@/utils';
import Tag from 'primevue/tag';
import { computed } from 'vue';

  const props = defineProps({ 
    status: { type: String, default: "" }, 
  }); 

  const colorInspStatus = computed<string>( () => {
    switch (props.status) {
      case 'approved': return "success";
      case 'reject': return "danger";
      case 'waiting_approve': return "warning";
      case 'in_process': return "info";
      default: return 'secondary';
    }
  })
</script>
  
<style lang="scss">  
  .tag-status-insp .p-tag.p-component{
    font-size: clamp(10px, 0.9vw, 12px);
    align-items: center;
    padding-block: 2px 0px;
  } 

</style>