<template>
    <div class="row mx-0">
        <div class="col-12 col-md-4">
            <FormField :label="$t('repair.inspection.status')" :label-class="['fw-bold']" >
                <!-- <Tag :severity="colorInspStatus" :value="snakeCaseToCapitalCase( modelValue.repair_inspection_status || $t('repair.text.inspection_not_yet') )" /> -->
                <!-- <InputText :value="snakeCaseToCapitalCase( modelValue.repair_inspection_status || $t('repair.text.inspection_not_yet') )" disabled /> -->
                <div class="text-disabled border-0 bg-white" > 
                    <TagInspectionStatus :status="modelValue.repair_inspection_status ?? ''" />
                </div>  
            </FormField> 
        </div>
        <div class="col-12 col-md-4">
            <FormField label="" :label-class="['fw-bold']" >
                <div class="d-flex align-items-center gap-2" style="height: 40px;">
                    <Button 
                        severity="secondary" outlined 
                        :label="$t(`repair.bn.${(!isView || !isInspect) && !isInspectApproved ? 'inspection' : 'inspection_view'}`)" 
                        style="height: 40px;" 
                        @click.prevent="openDialogChecklist = showDialogChecklist = true;"
                        v-if="userStrore.isPermission('portal_repair_inspection_view', 'portal_repair_work_order_engineer')"
                    />
                    <Button 
                        v-if="isInspected"
                        severity="secondary" outlined :label="$t('repair.bn.download_pdf')" 
                        @click.prevent="downloadPDF"
                        style="height: 40px;"
                    />
                </div>
            </FormField>
        </div>
    </div>

    <transition name="bounce" appear>
        <template v-if="showDialogChecklist">
            <form-repair-inspection-checkList
                v-model="openDialogChecklist"
                :code="modelValue?.uuid || ''"
                :is-view="isView || !isInspect"
                @on:after-hide="showDialogChecklist = false"
                @on:submit="submitInspcetion"
            ></form-repair-inspection-checkList>
        </template> 
    </transition>
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import { snakeCaseToCapitalCase, toastMsg } from "@/utils";
import { computed, inject, onMounted, PropType, ref } from "vue";  
import { REPAIR_INSP_STATUS, RepairWorkOrderRecordReq } from "@/services/model/repair.model";
import { useNotification } from "@/stores/notification.store";
import FormRepairInspectionCheckList from "./FormRepairInspectionCheckList.vue";
import TagInspectionStatus from "../../inspection-approve/content/TagInspectionStatus.vue";
import { useRepairAssetService } from "@/services/repair.service";
import { useUserStore } from "@/stores/user.store";

const startLoading = inject<() => void>("startLoading");
const stopLoading = inject<() => void>("stopLoading");

const userStrore = useUserStore();
const toast = toastMsg();
const notification = useNotification(); 

const repairService = useRepairAssetService();

const openDialogChecklist = ref<boolean>(false);
const showDialogChecklist = ref<boolean>(false);
 
const REPAIR_INSP_STATUS_FOR_ACTION = [ REPAIR_INSP_STATUS.InProcess, REPAIR_INSP_STATUS.Reject ]
const props = defineProps({
  modelValue: { type: Object as PropType<RepairWorkOrderRecordReq>, required: true },
  mode: { type: String, default: "view" },
  isProcess: { type: Boolean, default: false },  
  isView: { type: Boolean, default: false },  
});

const emit = defineEmits<{
    (e: "on:save", source: any): void | Promise<void>;
    (e: "update:modelValue", source: any): void | Promise<void>;
}>();

const updateValue = (key: string, value:any) => {
    const newValue = { ...props.modelValue, [key]: value };
    formValue.value = { ...newValue };
    
    // v$.value.$reset();
    emit('update:modelValue', { ...newValue });
};


const isCompleted = computed<boolean>( () => (
    (!!props.modelValue.closed_date || !!props.modelValue.cannot_repair) && 
    !props.modelValue.cancel_work_order && props.mode === 'record' 
) );

const isInspect = computed<boolean>( () => {  
 
    return ( REPAIR_INSP_STATUS_FOR_ACTION.includes( props.modelValue.repair_inspection_status || "") || !props.modelValue.repair_inspection_status ) 
});

const isInspectApproved = computed<boolean>( () => {
    // console.log( props.modelValue.repair_inspection_status === REPAIR_INSP_STATUS.Approved )
    return props.modelValue.repair_inspection_status === REPAIR_INSP_STATUS.Approved;  
});

const isInspected = computed<boolean>( () => (
    ( !!props.modelValue.repair_inspection_status && props.modelValue.repair_inspection_status === REPAIR_INSP_STATUS.Approved  )
));

const formValue = ref<RepairWorkOrderRecordReq>({});
 

defineExpose({
  update,
  getValue,
});

onMounted(async () => {
    try {   
        formValue.value = { ...props.modelValue }  
    } catch (e) {}
});

function update(data: RepairWorkOrderRecordReq) {
    formValue.value = data;
}

async function getValue() {
    try {  
 
        const payload = { 
            uuid: formValue.value.uuid, 
            repair_inspection_status: formValue.value.repair_inspection_status
        } 
        return payload;
    } catch ( err ) {
        notification.error({ error:err });
    }
}

function submitInspcetion( res: any){
    updateValue("repair_inspection_status", res?.status || REPAIR_INSP_STATUS.InProcess );
}

function downloadPDF(){
    startLoading?.();
    try {
        void repairService.downloadInspectionRepairForm(props.modelValue?.uuid ?? "")
        .then( () => {
            stopLoading?.();    
        })
        .catch(e => {
            toast.error("Error request.");
            stopLoading?.();
        });
    } finally {
    } 
}

</script>

<style lang="scss" >
</style>
  