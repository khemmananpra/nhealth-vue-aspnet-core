<template>
    <div class="row mx-0">
        <div class="col-12 col-lg-4">
            <FormField :label="$t('repair.request_quotation_date')" :label-class="['fw-bold']" path="waiting_quotation" :vee-validate="v$">
            <span class="text-disabled" v-if="isView">{{ !!modelValue.waiting_quotation ? moment(modelValue.waiting_quotation).format("DD/MM/YYYY HH:mm") : "-" }}</span> 
            <Calendar v-else
                :modelValue="modelValue.waiting_quotation"
                @update:modelValue="updateValue('waiting_quotation', $event)"
                hour-format="24"
                date-format="dd/mm/yy" 
                :placeholder="$t('repair.request_quotation_date', {pre: $t('cm.choose')})"
                :disabled="isView"
                show-time
                show-icon
            />
            </FormField>                               
        </div>  

        <div class="col-12 col-lg-4">
            <FormField :label="$t('repair.request_approve_date')" :label-class="['fw-bold']" path="request_approve_date" :vee-validate="v$">
            <span class="text-disabled" v-if="isView">{{ !!modelValue.request_approve_date ? moment(modelValue.request_approve_date).format("DD/MM/YYYY HH:mm") : "-" }}</span> 
            <Calendar v-else 
                :modelValue="modelValue.request_approve_date"
                @update:modelValue="updateValue('request_approve_date', $event)"
                hour-format="24"
                date-format="dd/mm/yy" 
                :placeholder="$t('repair.request_approve_date', {pre: $t('cm.choose')})"
                :disabled="isView"
                show-time
                show-icon
            />
            </FormField>                               
        </div>  

        <div class="col-12 col-lg-4">
            <FormField :label="$t('repair.request_spare_part_date')" :label-class="['fw-bold']" path="receive_spare_part_date" :vee-validate="v$">
            <span class="text-disabled" v-if="isView">{{ !!modelValue.receive_spare_part_date ? moment(modelValue.receive_spare_part_date).format("DD/MM/YYYY HH:mm") : "-" }}</span> 
            <Calendar v-else
                :modelValue="modelValue.receive_spare_part_date"
                @update:modelValue="updateValue('receive_spare_part_date', $event)"
                hour-format="24"
                date-format="dd/mm/yy" 
                :placeholder="$t('repair.request_spare_part_date', {pre: $t('cm.choose')})"
                :disabled="isView"
                show-time
                show-icon
            />
            </FormField>                               
        </div>  

        <div class="col-12 col-lg-4">
            <FormField :label="$t('repair.receive_spare_part_date')" :label-class="['fw-bold']" path="receive_part_date" :vee-validate="v$" >
            <span class="text-disabled" v-if="isView">{{ !!modelValue.receive_part_date ? moment(modelValue.receive_part_date).format("DD/MM/YYYY HH:mm") : "-" }}</span> 
            <Calendar v-else
                :modelValue="modelValue.receive_part_date"
                @update:modelValue="updateValue('receive_part_date', $event)"
                hour-format="24"
                date-format="dd/mm/yy" 
                :placeholder="$t('repair.receive_spare_part_date', {pre: $t('cm.choose')})"
                :disabled="isView"
                show-time
                show-icon
            />
            </FormField>                               
        </div>  

        <div class="col-12 col-lg-12">
            <!-- <label class="me-3 fw-bold mb-2">{{$t("cm.upload_document")}}</label> -->
            <FormField :label="$t('cm.upload_document')" :label-class="['fw-bold']" > 
            <MyFileUpload
                ref="uploadFilesRef"
                file-type="image" 
                accept-files=".jpg,.jpeg,.png,.pdf"
                :initial-files="uploadFiles"
                :download-function="repairService.getRepairFile" 
                :upload-function="onUploadFile" 
                :max-file-size="1048576 * 3"
                :disabled="isView"
                is-confirm-remove
            > 
                <template #message> 
                    <span class="text-danger text-center" style="font-size: 0.8em">* Maximum upload size 3 MB. per item.</span>
                    <span class="text-danger text-center" style="font-size: 0.8em">* JPG, PNG, PDF</span>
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
                            <InputText v-model="data.result.file_result[0][field]" style="height: 34px; width: 100%;"  :placeholder="data.original_file?.name" autofocus />
                        </template>
                    </Column>
                    <Column :header="$t('cm.file_name')">
                        <template #body="{ data }">
                        {{ data.original_file?.name }}
                        </template>
                    </Column>
                    <Column :header="$t('cm.uploaded_by')">
                        <template #body="{ data }">
                        {{ !!data.result?.file_result ? data.result?.file_result[0]?.created_by :  data.result?.file_result }}
                        </template>
                    </Column>
                    <Column :header="$t('cm.uploaded_date')">
                        <template #body="{ data }">
                            <template v-if="!!data.result?.file_result">
                                {{ !!data.result?.file_result[0]?.created_date ? moment(data.result?.file_result[0]?.created_date).format("DD/MM/YYYY") : "-" }} 
                            </template> 
                        </template>
                    </Column>
                    <Column :header="$t('cm.status')">
                        <template #body="{ data }">
                        {{ snakeCaseToCapitalCase(data.result?.status) }}
                        </template>
                    </Column>
                    <Column :header="$t('cm.action')" align-frozen="right" frozen >
                        <template #body="{ index, data:f }">
                            <div class="d-flex w-100s justify-content-start gap-2">
                                <Button
                                    v-if="f.result?.status === 'success' || f.result?.status === 'error' "
                                    icon="pi pi-download" 
                                    outlined size="small"
                                    style="width: 1.8rem; height: 1.75rem;" class="px-0"
                                    @click="handleDownloadFile(f.result?.file_result[0]?.uuid)"
                                />
                                <Button
                                    v-if="(f.result?.status === 'success' || f.result?.status === 'error') && !isView"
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

        <div class="col-12 col-lg-12"> 
            <FormField :label="$t('repair.title.spare_part')" :label-class="['fw-bold']" >
                <FormRepairSparePart @on:save="handleSparePart" @on:down-load="downloadRequisitionSparePartFormPDF" :source="sparePartSource" :view="isView" v-if="showMyComponent" />
            </FormField> 
        </div>
    </div> 
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import { dateTimeNoSeconds, removeExtension, snakeCaseToCapitalCase, toastMsg } from "@/utils";
import { computed, inject, onBeforeMount, onMounted, PropType, ref } from "vue"; 
import { useDataOptionService } from "@/services/data-options.service";
import { FileUploadImageResItem, Option } from "@/services/model/common.model";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { helpers, required, requiredIf } from "@vuelidate/validators";
import { AssetRepairWorkOrderFilesRes, RepairEngineer, RepairSparePart, RepairWorkOrderRecordReq } from "@/services/model/repair.model";
import { useNotification } from "@/stores/notification.store";
import { useRepairAssetService } from "@/services/repair.service";
import { FileItem } from "@/components/content/interface";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import moment from "moment";
import FormRepairSparePart from "./FormRepairSparePart.vue";
import { DataTableCellEditCompleteEvent } from "primevue/datatable";

const startLoading = inject<() => void>("startLoading");
const stopLoading = inject<() => void>("stopLoading");

const DATEFORMAT = "dd/mm/yy"; 
const toast = toastMsg();
const notification = useNotification(); 
const repairService = useRepairAssetService();
const isModalVisible = ref<boolean>(false);

const props = defineProps({
  modelValue: { type: Object as PropType<RepairWorkOrderRecordReq>, required: true },
  mode: { type: String, default: "view" },
  isProcess: { type: Boolean, default: false },  
  isView: { type: Boolean, default: false },  
});

const emit = defineEmits<{
    (e: "on:save", source: any): void | Promise<void>;
    (e: "on:add-spare", source: RepairWorkOrderRecordReq): void | Promise<void>;
    (e: "update:modelValue", source: any): void | Promise<void>;
}>(); 

const updateValue = (key: string, value:any) => {
    const newValue = { ...props.modelValue, [key]: value };
    formValue.value = { ...newValue };
    
    // v$.value.$reset();
    emit('update:modelValue', { ...newValue });
};

const uploadFiles = ref<FileItem[]>([]);
const uploadFilesRef = ref<typeof MyFileUpload | null>(null);
const formValue = ref<RepairWorkOrderRecordReq>({});

const showMyComponent = ref(false)
const sparePartSource = ref<RepairSparePart[]>([]);

const ptUploadTb = {
    table: { style: 'min-width: 50rem' },
    column: {
        bodycell: ({ state }) => ({
            class: [{ 'pt-0 pb-0': state['d_editing'] }]
        })
    }
};

const role = ref({
  waiting_quotation: {
    mustBeBeforeOrEqualRepairDate: helpers.withMessage(
      "request quotation date must be greater than repair date.",
      (value: any, vm: any) => {
        if (!value || !vm.repair_date) return true;
        return new Date(value) > new Date(vm.repair_date);
      }
    )
  },
  request_approve_date: { 
    valid: helpers.withMessage(
      "request approve date must be greater than request quotation date.",
      (value: any, vm: any) => {
        if (!value || !vm.waiting_quotation) return true;
        return moment(value).format("YYYYMMDDHHmm") > moment(vm.waiting_quotation).format("YYYYMMDDHHmm")
        }
    ),
  },    
  receive_spare_part_date: { 
    valid: helpers.withMessage(
        "request spare part date must be greater than request quotation or request approve date.",
            (value: any, vm: any) => {
                if (!value) return true;
                if (!vm.request_approve_date) return moment(value).format("YYYYMMDDHHmm") > moment(vm.waiting_quotation).format("YYYYMMDDHHmm");
                return moment(value).format("YYYYMMDDHHmm") > moment(vm.request_approve_date).format("YYYYMMDDHHmm")
        }
    ),
  },
  receive_part_date: { 
    valid: helpers.withMessage(
        "receive spare part date must be greater than previous related date (quotation, approve, or request spare part date)",
        (value: any, vm: any) => {
                if (!value) return true;
                if (!vm.request_approve_date && !vm.receive_spare_part_date) return moment(value).format("YYYYMMDDHHmm") > moment(vm.waiting_quotation).format("YYYYMMDDHHmm");
                if (!vm.receive_spare_part_date) return moment(value).format("YYYYMMDDHHmm") > moment(vm.request_approve_date).format("YYYYMMDDHHmm");
                return moment(value).format("YYYYMMDDHHmm") > moment(vm.receive_spare_part_date).format("YYYYMMDDHHmm")
        }
    ),
  },
});

const formRules = computed<ValidationArgs>(() => {
  return role;
});

const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true, $scope: false });

  
defineExpose({
  update,
  getValue,
});

onBeforeMount(() => {
  if (props.modelValue && (props.modelValue.quotation_files || []).length > 0) {
    const files = (props.modelValue.quotation_files || []).map( (m:AssetRepairWorkOrderFilesRes) => ({ 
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
        props.modelValue.waiting_quotation = !!props.modelValue.waiting_quotation ? new Date( moment( props.modelValue.waiting_quotation ).format("YYYY/MM/DD HH:mm") ) : null;
        props.modelValue.request_approve_date = !!props.modelValue.request_approve_date ? new Date( moment( props.modelValue.request_approve_date ).format("YYYY/MM/DD HH:mm") ) : null;
        props.modelValue.receive_spare_part_date = !!props.modelValue.receive_spare_part_date ? new Date( moment( props.modelValue.receive_spare_part_date ).format("YYYY/MM/DD HH:mm") ) : null;
        props.modelValue.receive_part_date = !!props.modelValue.receive_part_date ? new Date( moment( props.modelValue.receive_part_date ).format("YYYY/MM/DD HH:mm") ) : null;

        sparePartSource.value = props.modelValue.spare_parts || [];

        formValue.value = { ...props.modelValue };
        showMyComponent.value = true;
    } catch (e) {}
});

function update(data: RepairWorkOrderRecordReq) {
    formValue.value = data;
}

async function getValue() {
    try { 
        const valid = await v$.value.$validate();
        if (!valid) {
            const [ err ] = v$.value.$errors || [];
            console.log(err)
            setTimeout(() => {
                const fcs = document.getElementById(`form-field-${err.$property}`); 
                if(!!fcs){
                    window.scrollTo({ top: fcs.offsetTop - 90, behavior: "smooth" });
                }
            }, 200);
            return;
        }
        const files = uploadFilesRef.value?.getFiles() as FileItem[];
        
        const fileResult = files.flatMap( (m:FileItem) => {
            const { result:{file_result} } = m; 
            return ( file_result || [] ).flatMap( (m:FileUploadImageResItem) => ({ file_uuid: m?.uuid, file_desc_name: m?.file_name }));
        });

        formValue.value.spare_parts = sparePartSource.value;
        // formValue.value.spare_parts_cost = sparePartSource.value?.reduce( (a:number, v:RepairSparePart) => a += Number(v.total), 0);
        formValue.value.spare_parts_cost_decimal = Number( formValue.value.spare_parts_cost );

        const payload = { 
            uuid: formValue.value.uuid, 
            waiting_quotation: dateTimeNoSeconds(formValue.value.waiting_quotation),
            request_approve_date: dateTimeNoSeconds(formValue.value.request_approve_date),
            receive_spare_part_date: dateTimeNoSeconds(formValue.value.receive_spare_part_date),
            receive_part_date: dateTimeNoSeconds(formValue.value.receive_part_date),
            quotation_files: fileResult,
            spare_parts: formValue.value.spare_parts,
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
    // console.log( data, newValue, field, index );
    switch (field) { 
        case 'file_desc_name':
            if (!!newValue) data.result.file_result[0][field] = newValue;
            else event.originalEvent.preventDefault();
            break; 
        default: 
            if (newValue.trim().length > 0) data.result.file_result[0][field] = newValue;
            else event.originalEvent.preventDefault();
            break; 
    }

    // newFile.result.file_result[0][field] = data[field];
    // // console.log( index, newFile );
    // uploadFilesRef.value?.update(index, newFile); 
};

function getFileDescription( file:FileItem ){
    const { result, original_file } = file; 
    if( !result?.file_result) {
        return removeExtension( original_file?.name || "-");
    } else {
        const [ fs ] = result.file_result;
        return fs["file_desc_name"] || fs["file_name"];;
    }
};

async function handleSparePart( source: RepairSparePart[]) {
    sparePartSource.value = source;
    const spare_parts_cost = sparePartSource.value?.reduce( (a:number, v:RepairSparePart) => a += Number(v.total), 0);
    props.modelValue.spare_parts_cost = spare_parts_cost;
    updateValue("spare_parts", source);
};

function downloadRequisitionSparePartFormPDF(){
    startLoading?.();
    try {
        void repairService.downloadRequisitionSparePartForm(props.modelValue?.uuid ?? "")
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
    
    #quotation-tb-files {
        .p-datatable-wrapper{
            scrollbar-gutter: stable; 
            scrollbar-width: thin; 
            padding-left: 12px; 
        }
        th {  
            background: #f8f9fa !important; 
            border-radius: 0px !important;
        }
        td { 
            border-bottom: 1px solid #f3f3f3; 
        }
    }

    #wd-tb-spare-part {
        &.p-datatable .p-datatable-header { 
            padding-inline: .5rem 1rem;
            padding-block: .5rem .5rem; 
            color: rgb(131, 131, 129);
            font-weight: 500; 
        }
        table.p-datatable-table th,
        table.p-datatable-table td {
            font-size:clamp(10px, .9vw, 14px);
        }
        table.p-datatable-table .p-datatable-tbody tr.p-datatable-emptymessage td {
            background: #ffffff;
            text-align: center;
            font-style: italic;
            font-weight: 700;
            height: 32px !important;
        }      
    } 
</style>

<style lang="scss" scoped >
    
    :deep(.p-calendar-disabled input:disabled) {
        border-right: 1px solid #b3b3b3 !important;
    }
 
</style>
  