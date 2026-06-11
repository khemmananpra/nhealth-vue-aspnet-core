<template>
    <div class="row mx-0">
        <div class="col-12 col-lg-4"> 
            <FormField :label="$t('repair.case_analyzing')" :label-class="['fw-bold']" v-bind="vBind(isComplete, 'case_analyzing', v$)">
                <span class="text-disabled" v-if="isView">{{ modelValue.case_analyzing || "-" }}</span>
                <Dropdown v-else
                    :modelValue="modelValue.case_analyzing"
                    @update:modelValue="updateValue('case_analyzing', $event)"                    
                    :options="caseAnalyzingOption"
                    :placeholder="$t('repair.case_analyzing', { pre: $t('cm.choose') })"
                    :filter="true"
                    :disabled="isView"
                    option-label="name"
                    option-value="name"
                    style="height: 40px;"
                    reset-filter-on-hide
                    :class="[vClass(v$, 'case_analyzing'), 'rounded-0']" 
                />
            </FormField>
        </div>
        <div class="col-12 col-md-8"> 
            <!-- <FormField :label="$t('repair.case_analyzing_other')" :label-class="['fw-bold']" v-bind="caseAnalyzingOther ? { path: 'case_analyzing_other', 'vee-validate': v$ } : {}" > -->
            <FormField :label="$t('repair.case_analyzing_other')" :label-class="['fw-bold']" v-bind="vBind(caseAnalyzingOther, 'case_analyzing_other', v$)">
                <span class="text-disabled" v-if="isView">{{ modelValue.case_analyzing_other || "-" }}</span>
                <InputText v-else
                    :modelValue="modelValue.case_analyzing_other"
                    @update:modelValue="updateValue('case_analyzing_other', $event)"                     
                    :placeholder="$t('repair.case_analyzing_other', {pre: $t('cm.input')})" 
                    :disabled="modelValue.case_analyzing !== 'Other' || isView" 
                    :class="[vClass(v$, 'case_analyzing_other')]" 
                />
            </FormField>
        </div>
    </div>
    <div class="row mx-0">
        <div class="col-12 col-md-12">
            <FormField >
                <div class="d-flex flex-wrap" style="height: 40px; gap: 4.75rem; row-gap: 1.75rem;"> 
                    <div class="d-flex align-items-center gap-2 gap-md-3">
                        <Checkbox  
                            :modelValue="modelValue.fail_in_use"
                            @update:modelValue="updateValue('fail_in_use', $event)" 
                            inputId="fail_in_use-id" 
                            name="fail_in_use"
                            binary  
                            :disabled="isView"
                        />
                        <label for="fail_in_use-id" class="ml-2"> {{$t('repair.fail_in_use')}} </label>
                    </div>
                    <div class="d-flex align-items-center gap-2 gap-md-3">
                        <Checkbox 
                            :modelValue="modelValue.cannot_repair"
                            @update:modelValue="updateValue('cannot_repair', $event)" 
                            inputId="cannot_repair-id" 
                            name="cannot_repair" 
                            binary
                            :disabled="isView"
                        />
                        <label for="cannot_repair-id" class="ml-2"> {{$t('repair.cannot_repair')}} </label>
                    </div>
                    <div class="d-flex align-items-center gap-2 gap-md-3">
                        <Checkbox 
                            :modelValue="modelValue.cancel_work_order"
                            @update:modelValue="updateValue('cancel_work_order', $event)" 
                            inputId="cancel_work_order-id" 
                            name="cancel_work_order" 
                            binary
                            :disabled="isView"
                        />
                        <label for="cancel_work_order-id" class="ml-2"> {{$t('repair.cancel_work_order')}} </label>
                    </div>
                </div>
            </FormField>
        </div>
        <div class="col-12 col-lg-4">
            <FormField :label="$t('repair.complete_date')" :label-class="['fw-bold']" v-bind="vBind(cancelReasonRequired || isComplete, 'closed_date', v$)" >
            <span class="text-disabled" v-if="isView">{{ !!modelValue.closed_date ? moment(modelValue.closed_date).format("DD/MM/YYYY HH:mm") : "-" }}</span>
            <Calendar v-else
                :modelValue="modelValue.closed_date"
                @update:modelValue="updateValue('closed_date', $event)"
                hour-format="24"
                :date-format="DATEFORMAT" 
                :placeholder="$t('repair.complete_date', {pre: $t('cm.choose')})" 
                :disabled="isView || !!modelValue.cancel_work_order"
                :class="[vClass(v$, 'closed_date')]"
                show-time
                show-icon
            />
            </FormField>                               
        </div>
        <div class="col-12 col-md-8">
            <FormField :label="$t('repair.cancel_reason')" :label-class="['fw-bold']" v-bind="vBind(cancelReasonRequired, 'cancel_reason', v$)">
                <span class="text-disabled" v-if="isView">{{ modelValue.cancel_reason }}</span>
                <InputText v-else
                    :modelValue="modelValue.cancel_reason"
                    @update:modelValue="updateValue('cancel_reason', $event)" 
                    :placeholder="$t('repair.cancel_reason', {pre: $t('cm.input')})"
                    :disabled="isView"
                    :class="[vClass(v$, 'cancel_reason')]"
                />
            </FormField>
        </div>
        <div class="col-12 col-sm-12">
            <FormField :label="$t('repair.repair_remark')" path="repair_remark" :label-class="['fw-bold']"> 
                <div v-if="isView" class="text-description text-pre" style="min-height: 103px; line-height: 1.454;" v-html="modelValue.repair_remark || '-'"></div>
                <Textarea v-else
                    class="w-100"
                    :modelValue="modelValue.repair_remark"
                    @update:modelValue="updateValue('repair_remark', $event)"                 
                    :placeholder="`${$t('repair.repair_remark', {pre: $t('cm.input')})}`" 
                    :rows="3" 
                />
            </FormField>
        </div>
        <div class="col-12 col-sm-12">
            <FormField :label="$t('repair.sign_option')" :label-class="['fw-bold']" v-if="!isView">
                <div class="d-flex flex-wrap" style="height: 40px; gap: 4.75rem; row-gap: 1.75rem;">
                <template v-for="(opt, index) of SIGNOPTIONDATA">
                    <div class="d-flex align-items-center gap-2" style="height: 40px;">
                        <RadioButton  
                            :modelValue="modelValue.customer_online_sign"
                            @update:modelValue="updateValue('customer_online_sign', $event)"                              
                            :input-id="`${opt.name}-${index}`" 
                            :name="opt.name" 
                            :value="opt.value"
                        />
                        <label :for="`${opt.name}-${index}`" class="ml-2 pointer"> {{ $t(`repair.${opt.name}`) }}</label>
                    </div>
                </template> 
                </div>
            </FormField>
        </div>
        <!-- <transition name="fade" appear> -->
            <div class="col-12 col-sm-12 col-lg-6" v-if="modelValue.customer_online_sign === 'y' && !isView">
                <!-- <label class="me-3 fw-bold mb-2">{{$t("cm.upload_document")}}</label> -->
                <FormField 
                    :label="$t('repair.customer_sign')"
                    :label-class="[`fw-bold ${isCompletedOnline ? 'required' : ''}`]"
                    v-bind="vBind(isCompletedOnline, 'customer_signature', v$)"
                >
                    <MySignatureField 
                        @on:save="(sign:any) => updateValue('customer_signature', sign)" 
                        :signature="modelValue?.customer_signature || ''" 
                        :view="isView" 
                        :class-name="vString(v$, 'customer_signature')"
                    />
                </FormField>
            </div> 
            <div class="col-12 col-sm-12 col-lg-6" v-if="modelValue.customer_online_sign === 'y' && !isView">
                <!-- <label class="me-3 fw-bold mb-2">{{$t("cm.upload_document")}}</label> -->
                <FormField 
                    :label="$t('repair.customer_sign_name')"
                    :label-class="[`fw-bold ${isCompletedOnline ? 'required' : ''}`]"
                    v-bind="vBind(isCompletedOnline, 'customer_signature_name', v$)"
                >
                    <InputText 
                        :modelValue="modelValue.customer_signature_name"
                        @update:modelValue="updateValue('customer_signature_name', $event)" 
                        :placeholder="$t('repair.customer_sign_name', {pre: $t('cm.input')})"
                        :disabled="isView" 
                    />
                </FormField>
            </div> 
        <!-- </transition> -->

        <!-- <transition name="fade" appear> -->
            <!-- modelValue.customer_online_sign === 'n' -->
            <div class="col-12 col-lg-12" v-if="isView && isClosed">
                <!-- <label class="me-3 fw-bold mb-2">{{$t("cm.upload_document")}}</label> -->
                <FormField 
                    :label="$t('repair.upload_manual_sign')" 
                    :label-class="[`fw-bold ${showUplodaFile ? 'required' : ''}`]" 
                    v-bind="vBind(showUplodaFile && mounted && submitedUpload, 'customer_sign_manual_file', v$)"    
                >
                <MyFileUpload
                    ref="uploadFilesRef"
                    file-type="image" 
                    accept-files=".jpg,.jpeg,.png,.pdf"
                    :initial-files="uploadFiles"
                    :download-function="repairService.getRepairFile" 
                    :upload-function="onUploadFile" 
                    :max-file-size="1048576 * 3"
                    :max-file-limit="1"
                    :disabled="!showUplodaFile"
                    is-confirm-remove
                    :class-name="mounted && submitedUpload ? vExtra(v$, 'customer_sign_manual_file', { 'border': true, 'p-component': true }) : {}"
                    @on:file-update="uploaded"
                >
                    <template #message> 
                        <span class="text-danger text-center" style="font-size: 0.8em">* Maximum upload size 3 MB. per item.</span>
                        <span class="text-danger text-center" style="font-size: 0.8em">* JPG, PNG, PDF</span>
                    </template>

                    <template #header-left>
                        <Button 
                            size="small" severity="danger" icon="pi pi-file" outlined 
                            :label="$t('repair.bn.summary_work_order')" 
                            @click.prevent="downloadSummaryWorkOrderFormPDF"
                            v-if="showUplodaFile"
                        />
                    </template>

                    <template #customContent="{file, files, remove, removeCall, preview}"> 
                        <DataTable 
                            responsive-layout="scroll" scrollable scrollHeight="400px" class="p-datatable-small" 
                            id="quotation-tb-files" 
                            :value="files" editMode="cell" @cell-edit-complete="onCellEditComplete" 
                            :pt="ptUploadTb" 
                        >
                        <Column header="#">
                            <template #body="{ index }"> {{ index + 1 }} </template>
                        </Column>
                        <Column :header="$t('cm.file')">
                            <template #body="{ data }">
                                <component :is="preview(data)" />
                            </template>
                        </Column>
                        <Column key="file_desc_name" field="file_desc_name" :header="$t('cm.file_desc_name')" style="width: 365px;">
                            <template #body="{ data }">
                            {{ getFileDescription(data) }}
                            </template>
                            <template #editor="{ data, field }" v-if="!isView">
                                <InputText v-model="data.result.file_result[0][field]" style="height: 34px; width: 100%;" :placeholder="data.original_file?.name" autofocus />
                            </template>
                        </Column>
                        <Column :header="$t('cm.file_name')">
                            <template #body="{ data }">
                            {{ data.original_file?.name }}
                            </template>
                        </Column>
                        <Column :header="$t('cm.status')">
                            <template #body="{ data }">
                            {{ snakeCaseToCapitalCase(data.result?.status) }}
                            </template>
                        </Column>
                        <Column :header="$t('cm.action')">
                            <template #body="{ index, data:f }">
                                <div class="d-flex w-100s justify-content-start gap-2">
                                    <Button
                                        v-if="f.result?.status === 'success' || f.result?.status === 'error'"
                                        icon="pi pi-download" 
                                        outlined size="small"
                                        style="width: 1.8rem; height: 1.75rem;" class="px-0"
                                        @click="handleDownloadFile(f.result?.file_result[0]?.uuid)"
                                    />
                                    <Button
                                        v-if="(f.result?.status === 'success' || f.result?.status === 'error') && showUplodaFile"
                                        icon="pi pi-times" 
                                        outlined size="small" severity="danger"
                                        style="width: 1.8rem; height: 1.75rem;" class="px-0"
                                        @click="uploadFilesRef?.beforeRemoveFile(index, f, files, removeCall)"
                                    />
                                </div>
                            </template>
                        </Column>
                        </DataTable> 
                    </template> 
                </MyFileUpload>
                </FormField>
            </div> 
        <!-- </transition> -->
    </div>    
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import { numberWithComma, removeExtension, snakeCaseToCapitalCase, toastMsg } from "@/utils";
import { computed, inject, onBeforeMount, onMounted, onUnmounted, PropType, ref, watch } from "vue";
import { vClass, vString, vExtra, vBind } from "@/utils/validation.util";  
import { AssetRepairWorkOrderFilesRes, RepairWorkOrderRecordReq, SIGNOPTIONDATA } from "@/services/model/repair.model";
import { useNotification } from "@/stores/notification.store";
import { useDataOptionService } from "@/services/data-options.service";
import { FileUploadImageResItem, Option } from "@/services/model/common.model";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { helpers, required, requiredIf } from "@vuelidate/validators";
import { Value } from "sass";
import { FileItem } from "@/components/content/interface";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import { useRepairAssetService } from "@/services/repair.service";
import MySignatureField from "@/components/content/MySignatureField.vue";
import { DataTableCellEditCompleteEvent } from "primevue/datatable";
import moment from "moment";

const startLoading = inject<() => void>("startLoading");
const stopLoading = inject<() => void>("stopLoading");
const DATEFORMAT = "dd/mm/yy";

const toast = toastMsg();
const notification = useNotification(); 
const dataOptionService = useDataOptionService();
const repairService = useRepairAssetService();
 
const ptUploadTb = {
    table: { style: 'min-width: 50rem' },
    column: {
        bodycell: ({ state }) => ({
            class: [{ 'pt-0 pb-0': state['d_editing'] }]
        })
    }
};

const caseAnalyzingOption = ref<Option[]>([]);
const uploadFiles = ref<FileItem[]>([]);
const uploadFilesRef = ref<typeof MyFileUpload | null>(null);
const mounted = ref<boolean>(false);
const submitedUpload = ref<boolean>(false);

const props = defineProps({
  modelValue: { type: Object as PropType<RepairWorkOrderRecordReq>, required: true },
  formLoaded: { type: Object as PropType<RepairWorkOrderRecordReq>, required: true },
  mode: { type: String, default: "view" },
  isProcess: { type: Boolean, default: false }, 
  isView: { type: Boolean, default: false },
});

const emit = defineEmits<{
  (e: "on:save", source: any): void | Promise<void>;
  (e: "update:modelValue", source: any): void | Promise<void>;
}>();

const updateValue = (key: string, value:any) => {
    if( key === "case_analyzing" && value?.toLowerCase() !== 'other') {
        props.modelValue.case_analyzing_other = undefined;
    }

    if( key === "cancel_work_order" ){
        props.modelValue.cannot_repair = null;
        props.modelValue.closed_date = null;
    }

    if( key === "cannot_repair" ){
        props.modelValue.cancel_work_order = null;
    }

    const newValue = { ...props.modelValue, [key]: value };
    formValue.value = {...newValue};
    
    emit('update:modelValue', { ...newValue });
};

const formValue = ref<RepairWorkOrderRecordReq>({});

defineExpose({ 
  getValue,
  getUploadFile,
});


const isClosed = computed<boolean>( () => (
    (!!props.modelValue.closed_date || !!props.modelValue.cannot_repair) && !props.modelValue.cancel_work_order 
))

const isComplete = computed<boolean>( () => ( 
    isClosed.value && props.mode === 'record'
))

const showUplodaFile = computed<boolean>( () => ( 
    isClosed.value && (props.formLoaded.customer_sign_manual_file?.length ?? 0) < 1
))

const cancelReasonRequired = computed<boolean>( () => { 
    const { cancel_work_order, cannot_repair } = props.modelValue;
    // console.log( props.modelValue );
    // if( !(!!cancel_work_order || !!cannot_repair)) v$.value.$reset();
    return !!cancel_work_order || !!cannot_repair
});

const cannotCheckRequired = computed<boolean>( () => { 
    const { cannot_repair, cancel_work_order } = props.modelValue;
    return !!cannot_repair && !cancel_work_order 
});

const caseAnalyzingOther = computed<boolean>( () => { 
    const { case_analyzing } = props.modelValue;
    // console.log( props.modelValue );
    return case_analyzing?.toLowerCase() === 'other'
});

const isCompletedOnline = computed<boolean>( () => { 
    return !!isComplete.value && props.modelValue.customer_online_sign === 'y'
});

const isCompletedManual = computed<boolean>( () => {
    return !!isComplete.value && props.modelValue.customer_online_sign === 'n'
});

// const role = ref({ 
//     cancel_reason: { required: requiredIf(cancelReasonRequired) },
//     case_analyzing: { required: requiredIf(isComplete) },
//     case_analyzing_other: { required: requiredIf(caseAnalyzingOther) },
//     closed_date: {
//         required: requiredIf(cannotCheckRequired),
//         valid: helpers.withMessage(
//             "[Complete date] should be greater than to [Repair date].",
//             (value: any, vm: any) => {
//                 if( !value ) return true;
//                 console.log( value, vm )
//                 return new Date(value) > new Date(vm.repair_date)
//             }
//             ),
//         },
//     customer_signature: { required: requiredIf(isCompletedOnline) },
//     customer_signature_name: { required: requiredIf(isCompletedOnline) },
//     customer_sign_manual_file: {
//         valid: helpers.withMessage(
//             "The value is required",
//             (value: any, vm: any) => { 
//                 return !( value?.length < 1 && (isClosed.value && !!props.isView) )
//             }
//         ),
//     },
// });

const formRules = computed<ValidationArgs>(() => {
    const role: any = { 
        cancel_reason: { required: requiredIf(cancelReasonRequired) },
        case_analyzing: { required: requiredIf(isComplete) },
        case_analyzing_other: { required: requiredIf(caseAnalyzingOther) },
        closed_date: {
            required: requiredIf(cannotCheckRequired),
            valid: helpers.withMessage(
                "[Complete date] should be greater than to [Repair date].",
                (value: any, vm: any) => {
                    if (!value || !vm.repair_date) return true;

                    const closedDate = new Date(value);
                    const repairDate = new Date(vm.repair_date);

                    const cpFormat = "YYYY/MM/DD HH:mm";
                    const formattedClosedDate = moment(closedDate).format(cpFormat);
                    const formattedRepairDate = moment(repairDate).format(cpFormat);

                    const closedDateForCompare = new Date(formattedClosedDate);
                    const repairDateForCompare = new Date(formattedRepairDate);

                    const result = closedDateForCompare.getTime() > repairDateForCompare.getTime();

                    // console.log('[Validation] Closed Date:', formattedClosedDate, `(${closedDateForCompare.getTime()})`);
                    // console.log('[Validation] Repair Date:', formattedRepairDate, `(${repairDateForCompare.getTime()})`);
                    // console.log('[Validation] Result (is closed_date > repair_date?):', result);

                    return result;
                }
            ),
        },
        customer_signature: { required: requiredIf(isCompletedOnline) },
        customer_signature_name: { required: requiredIf(isCompletedOnline) },
        customer_sign_manual_file: {
            valid: helpers.withMessage(
                "The value is required",
                (value: any, vm: any) => { 
                    return !( value?.length < 1 && (isClosed.value && !!props.isView) )
                }
            ),
        },
    }; 

    if(!cannotCheckRequired.value) {
        delete role.closed_date.required;
    }
    
    return role as ValidationArgs;
});

const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true, $scope: false });

watch(
  () => props.modelValue.repair_date,
  (newValue, oldValue) => {
    // console.log('[WATCH] Repair date changed from', oldValue, 'to', newValue);
    formValue.value.repair_date = newValue; // Keep local state in sync
    if (v$.value.closed_date) {
    //   console.log('[WATCH] Touching closed_date validation');
      v$.value.closed_date.$touch();
    }
  }
);

onBeforeMount(() => {
    v$.value.$reset();
    if (props.modelValue && (props.modelValue.customer_sign_manual_file || []).length > 0) {
        const files = (props.modelValue.customer_sign_manual_file || []).map( (m:AssetRepairWorkOrderFilesRes) => ({ 
            result: {
                status: "default",
                file_result: [
                {
                    ...m,
                    uuid: m.file_uuid,
                    result: true,
                    file_name: m.file_name,
                    file_desc_name: m.file_desc_name,
                }],
            }, 
        }));
        uploadFiles.value = files
    }
}); 

onMounted(async () => {
    try { 
        const [
            caseAnalyzingOptionsRes,  
        ] = await Promise.all([ 
            dataOptionService.getCaseAnalyzing(),   
        ]);

        caseAnalyzingOption.value = caseAnalyzingOptionsRes.data.data;  
        
        props.modelValue.customer_online_sign = props.modelValue.customer_online_sign || 'y';
        
        
        props.modelValue.closed_date = !!props.modelValue.closed_date ? new Date( moment( props.modelValue.closed_date ).format("YYYY/MM/DD HH:mm") ) : null;
        // props.modelValue.uuid = props.modelValue.uuid;
        
        // props.modelValue.case_analyzing = props.modelValue.case_analyzing === "y";
        // props.modelValue.case_analyzing_other = props.modelValue.case_analyzing_other === "y";
        props.modelValue.fail_in_use = props.modelValue.fail_in_use === "y";
        props.modelValue.cancel_work_order = props.modelValue.cancel_work_order === "y";
        props.modelValue.cannot_repair = !props.modelValue.cancel_work_order ? props.modelValue.cannot_repair === "y" : null;
        // props.modelValue.cancel_reason = props.modelValue.cancel_reason;
        // props.modelValue.closed_date = props.modelValue.closed_date; 
        // props.modelValue.repair_remark = props.modelValue.repair_remark; 
        formValue.value = {...props.modelValue};
        // console.log('[DEBUG] FormRepairResultSummary component mounted. Resetting validation state.');
        v$.value.$reset();
        mounted.value = true;
        console.log(v$);
    } catch (e) {}
}); 

onUnmounted(() => {
    // Reset the form value when the component is unmounted
    formValue.value = {};
    v$.value.$reset();
});

async function getValue() {
    try {   
        const valid = await v$.value.$validate();
        if (!valid) {
            const [ err ] = v$.value.$errors || [];
            setTimeout(() => {
                const fcs = document.getElementById(`form-field-${err.$property}`); 
                if(!!fcs){
                    window.scrollTo({ top: fcs.offsetTop - 90, behavior: "smooth" });
                }
            }, 200);
            console.log("valid", valid, err);
            return { payload: null, error: err.$message };
        } 

        // console.log("formValue", props.modelValue);
        const payload = { 
            uuid: props.modelValue.uuid, 
            case_analyzing: props.modelValue.case_analyzing,
            case_analyzing_other: props.modelValue.case_analyzing_other,

            fail_in_use: !!props.modelValue.fail_in_use ? "y" : undefined,
            cancel_work_order: !!props.modelValue.cancel_work_order ? "y" : undefined,
            cannot_repair: (!!props.modelValue.cannot_repair && !props.modelValue.cancel_work_order) ? "y" : undefined,

            cancel_reason: props.modelValue.cancel_reason,
            closed_date: props.modelValue.closed_date,
            repair_remark: props.modelValue.repair_remark,
            customer_online_sign: props.modelValue.customer_online_sign,
            customer_sign_manual_file: [], //props.modelValue.customer_sign_manual_file,
            customer_signature: props.modelValue.customer_signature,
            customer_signature_name: props.modelValue.customer_signature_name,
        }
        // const payload = { 
        //     ...props.modelValue, 
        // };

        return { payload };
    } catch ( err ) {
        notification.error({ error:err });
    }
}

async function getUploadFile() {
   try {  
        submitedUpload.value = true;
        const valid = await v$.value.$validate();
        if (!valid) {
            const [ err ] = v$.value.$errors || [];
            setTimeout(() => {
                const fcs = document.getElementById(`form-field-${err.$property}`); 
                if(!!fcs){
                    window.scrollTo({ top: fcs.offsetTop - 90, behavior: "smooth" });
                }
            }, 200);
            return;
        }

        // if( props.modelValue.customer_online_sign === 'n' ) {
            const files = uploadFilesRef.value?.getFiles() as FileItem[];
            
            const fileResult = files.flatMap( (m:FileItem) => {
                const { result:{file_result} } = m; 
                return ( file_result || [] ).flatMap( (m:FileUploadImageResItem) => ({ file_uuid: m?.uuid, file_desc_name: m?.file_name }));
            }); 
            
            props.modelValue.customer_sign_manual_file = fileResult;
            props.modelValue.customer_signature = null;
        // } else {
        //     props.modelValue.customer_sign_manual_file = [];
        // }


        const payload = { 
            uuid: props.modelValue.uuid, 
            customer_sign_manual_file: props.modelValue.customer_sign_manual_file
        } 

        return payload;
    } catch ( err ) {
        notification.error({ error:err });
    }    
}

function handleDownloadFile(uuid: string | null) { 
  void repairService.downloadRepairFile(uuid || "").catch((err) => {
      //console.log(err);
  });
}
    
async function onUploadFile(file: File) {
    return repairService.workOrderUploadFile(file)
    .then((res) => {
        const { data: f } = res.data as any;
        // console.log( f );
        return { file_result: [{ ...f, result: true, uuid: f.file_uuid, file_desc_name:f.file_name  }] };
    })
    .catch(() => ({ file_result: [{ result: false }] }));
}
     
const onCellEditComplete = (event:DataTableCellEditCompleteEvent) => {
    const { data, newValue, field, index } = event; 
    // const file = uploadFilesRef.value?.getFiles();
    // const newFile = file[index] as any; 
    switch (field) { 
        case 'file_desc_name':
            if (!!newValue) data[field] = newValue;
            else event.originalEvent.preventDefault();
            break; 
        default: 
            if (newValue.trim().length > 0) data[field] = data[field];
            else event.originalEvent.preventDefault();
            break; 
    }


    // newFile.result.file_result[0][field] = data[field];
    // console.log( index, newFile );
    // uploadFilesRef.value?.update(index, newFile); 
};

function getFileDescription( file:FileItem ){
    const { result, original_file } = file; 
    if( !result?.file_result) {
        return removeExtension( original_file?.name || "-");
    } else {
        const [ fs ] = result.file_result;
        return fs["file_desc_name"] || fs["file_name"];
    }
};

function uploaded( files: FileItem[] ){
    // const files = quotationFilesRef.value?.getFiles() as FileItem[];
            
    const fileResult = files.flatMap( (m:FileItem) => {
        const { result:{file_result} } = m; 
        return ( file_result || [] ).flatMap( (m:FileUploadImageResItem) => ({ file_uuid: m?.uuid, file_desc_name: m?.file_name }));
    });

    updateValue("customer_sign_manual_file", fileResult);
}


function downloadSummaryWorkOrderFormPDF(){
    startLoading?.();
    try {
        void repairService.downloadSummaryWorkOrderForm(formValue.value?.uuid ?? "")
        .then( () => {
            stopLoading?.();     
        })
        .catch(e => {
            toast.error("Error request.");
            stopLoading?.();
        });
    } finally {} 
}
</script>

<style lang="scss" >
    .fade-enter-active, .fade-leave-active {
        transition: opacity 0.5s;
    }

    .fade-enter-from, .fade-leave-to {
        opacity: 0;
    }

</style>
  