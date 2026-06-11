<template>
    <div class="h-100" style="position: relative; min-height: 40vh; padding-block: 1.75rem;">
    <Loader :is-loading="loading" loading-text="" :style="{'border-radius':'8px'}"></Loader>
 
    <Timeline :value="content"> 
        <template #opposite="slotProps">
            <small class="p-text-secondary">{{!!slotProps.item.action_date ? moment(slotProps.item.action_date).format("DD/MM/YYYY HH:mm") : "-"}}</small>
        </template>
        <!-- <template #marker="slotProps">
            <span :style="{ backgroundColor: slotProps.item.color }"> 
            </span>
        </template> -->
        <template #content="slotProps">
            {{ snakeCaseToCapitalCase( slotProps.item.status ) }}
        </template>
    </Timeline>
    </div>     
</template>

<script setup lang="ts">
import { numberWithComma, snakeCaseToCapitalCase, toastMsg } from "@/utils";
import { computed, onMounted, PropType, ref } from "vue";   
import Timeline from "primevue/timeline"; 
import { useRepairAssetService } from "@/services/repair.service";
import { RepairTimeStatusRes } from "@/services/model/repair.model";
import moment from "moment";
import Loader from "@/components/layout/Loader.vue";

const repairService = useRepairAssetService();

const loading = ref<boolean>(true);

const props = defineProps({ 
  code: { type: String, default: "view" }, 
});

const events = ref([
    { status: 'Ordered', date: '15/10/2020 10:30', icon: 'pi pi-shopping-cart', color: '#9C27B0'},
    { status: 'Processing', date: '15/10/2020 14:00', icon: 'pi pi-cog', color: '#673AB7' },
    { status: 'Shipped', date: '15/10/2020 16:15', icon: 'pi pi-shopping-cart', color: '#FF9800' },
    { status: 'Delivered', date: '16/10/2020 10:00', icon: 'pi pi-check', color: '#607D8B' }
]);

const content = ref<RepairTimeStatusRes[]>([])

onMounted(async () => {

    try {   
        const res = await repairService.getAssetRepairTimeLineStatus(props.code);

        const { data } = res.data;
        content.value = data;
    } catch (e) {

    } finally {
        setTimeout( () => loading.value = false, 600 );
    }
});
 

</script>

<style lang="scss" >
</style>
  