<template>
    <Card class="section-card">
    <template #header>
    <div class="d-flex flex-wrap align-items-center justify-content-between w-100">
        <div class="d-flex align-items-center justify-content-start gap-2 w-50">
            <span class="text-sm text-400 font-bolds section-txt-h" v-if="view" >{{$t('cm.list')}}</span> 
            <template v-else>
                <Button size="small" severity="secondary" icon="pi pi-plus" outlined :label="$t('repair.bn.add_spare_part')" @click.prevent="open" /> 
                <Button size="small" severity="danger" icon="pi pi-file" outlined :label="$t('repair.bn.requisition_spare_part')" @click.prevent="emit('on:downLoad', {})" /> 
            </template>
        </div>
        <div class="d-flex align-items-center justify-content-start gap-2 w-50">  
        </div> 
    </div>
    </template>
    <template #content>
        <div class="row">
            <div class="col-12">
                <div class="container pb-2">
                    <DataTable :value="sparePartSource" tableStyle="" :paginator="false" id="wd-tb-spare-part" striped-rows  > 
                        <Column field="part_name" :header="$t('repair.tb.part_name')"></Column>
                        <Column field="serial_no" :header="$t('repair.tb.sn')"></Column>
                        <Column field="unit" :header="$t('repair.tb.unit')"  ></Column>
                        <Column field="price" :header="$t('repair.tb.price')" class="text-end pe-3">
                            <template #body="{ data }">
                                <span>{{ numberWithComma(data.price) }}</span>
                            </template>                        
                        </Column>
                        <Column field="qty" :header="$t('repair.tb.qty')" class="text-end pe-3">
                            <template #body="{ data }">
                                <span>{{ numberWithComma(data.qty) }}</span>
                            </template>                        
                        </Column>
                        <Column field="total" :header="$t('repair.tb.total')" class="text-end pe-3">
                            <template #body="{ data }">
                                <!-- <span>{{ numberWithComma(data.total) }}</span> -->
                                 <span>{{ numberWithComma(Number(data.price) * Number(data.qty)) }}</span>
                            </template>
                        </Column>
                        <Column :header="$t('cm.action')" class="text-end" style="width: 100px; text-align: end;">
                            <template #body="{ data }">
                                <div class="w-100 d-inline-flex gap-2 justify-content-end align-items-end">
                                    <Button 
                                        size="small" icon="pi pi-pencil" outlined severity="success" 
                                        class="tb-bn" style="width: 1.8rem; height: 1.8rem;"
                                        @click.prevent="() => handleEditSparePart(data)" 
                                        v-if="!view" 
                                    />
                                    <Button 
                                        size="small" icon="pi pi-trash" outlined severity="danger" 
                                        class="tb-bn" style="width: 1.8rem; height: 1.8rem;"
                                        @click.prevent="() => handleDelSparePart(data)" 
                                        v-if="!view" 
                                    />
                                </div>
                            </template>
                        </Column>
                        <template #empty>
                            <div class="col-12 d-flex justify-content-center">
                                <span class="text-empty">{{ $t('cm.empty_list') }}</span>
                            </div>
                        </template>
                    </DataTable>                                  
                </div>
            </div>
        </div>                        
    </template>
    </Card>

    
    <Dialog 
      :visible.sync="isModalVisible" 
      :draggable="false"
      :style="{ width: '40vw', marginTop: '60px' }"
      :breakpoints="{ '1199px': '60vw', '575px': '90vw' }"
      :header="$t('repair.title.spare_part_create')"
      @update:visible="(e:any) => isModalVisible = e "
      position="top"
      modal
    > 
    <div class="container-xl container-fluid repair-spare-form-layout">
        <div class="row mx-0">
            <div class="col-12 col-md-6">
                <FormField :label="$t('repair.spare_part.part_name')" :label-class="['fw-bold']" path="part_name" :vee-validate="v$" >
                    <InputText v-model="formValue.part_name" :placeholder="$t('repair.spare_part.part_name', {pre: $t('cm.input')})" />
                </FormField>
            </div>
            <div class="col-12 col-md-6">
                <FormField :label="$t('repair.spare_part.sn')" :label-class="['fw-bold']" path="serial_no" >
                    <InputText v-model="formValue.serial_no" :placeholder="$t('repair.spare_part.sn', {pre: $t('cm.input')})" />
                </FormField>
            </div>
            <div class="col-12 col-md-3">
                <FormField :label="$t('repair.spare_part.unit')" :label-class="['fw-bold']" path="unit" :vee-validate="v$" >
                    <InputText v-model="formValue.unit" :placeholder="$t('repair.spare_part.unit', {pre: $t('cm.input')})" />
                </FormField>
            </div>
            <div class="col-12 col-md-3">
                <FormField :label="$t('repair.spare_part.price')" :label-class="['fw-bold']" path="price" :vee-validate="v$" >
                    <InputNumber v-model="formValue.price" :placeholder="$t('repair.spare_part.price', {pre: $t('cm.input')})" />
                </FormField>
            </div>
            <div class="col-12 col-md-3">
                <FormField :label="$t('repair.spare_part.qty')" :label-class="['fw-bold']" path="qty" :vee-validate="v$" >
                    <InputNumber v-model="formValue.qty" :placeholder="$t('repair.spare_part.qty', {pre: $t('cm.input')})" />
                </FormField>
            </div>
            <div class="col-12 col-md-3">
                <FormField :label="$t('repair.spare_part.total')" :label-class="['fw-bold']" path="total" >
                    <InputText :value="numberWithComma((Number(formValue.price) * Number(formValue.qty)) || 0)" :placeholder="$t('repair.spare_part.total', {pre: $t('cm.input')})" disabled />
                </FormField>
            </div>
        </div>
    </div> 
    <template #footer>
        <div class="row" style="row-gap: 8px;">
            <!-- #region button left -->
            <div class="col-12 col-sm-6 d-flex justify-content-start align-items-center gap-3">
                <!--  -->
            </div>
            <!-- #endregion -->
            
            <!-- #region button right -->      
            <div class="col-12 col-sm-6 d-flex justify-content-start justify-content-sm-end align-items-center gap-3">
                <Button :label="$t('cm.add')" @click.prevent="handleAddSparePart" />
                <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="close" />
            </div>
            <!-- #endregion --> 
            <!-- <Signature /> -->
        </div> 
    </template>
    </Dialog> 
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import { numberWithComma, toastMsg } from "@/utils";
import { computed, onMounted, PropType, ref } from "vue"; 
import { useDataOptionService } from "@/services/data-options.service";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { RepairSparePart, RepairWorkOrderRecordReq } from "@/services/model/repair.model";
import { useNotification } from "@/stores/notification.store";
import { v4 as uuidv4 } from 'uuid';
import InputNumber from "primevue/inputnumber";
import InputText from "primevue/inputtext";
import { useRepairAssetService } from "@/services/repair.service";
 
const toast = toastMsg();
const notification = useNotification();
const isModalVisible = ref<boolean>(false); 

const props = defineProps({
  source: { type: Array as PropType<RepairSparePart[]>, default: []  },
  mode: { type: String, default: "view" },
  isProcess: { type: Boolean, default: false },
  view: { type: Boolean, default: false },
  show: { type: Boolean, default: false }
});

const emit = defineEmits<{
  (e: "on:save", source: any): void | Promise<void>;
  (e: "on:downLoad", source: any): void | Promise<void>;
}>();
 
const formValue = ref<RepairSparePart>({});
const sparePartSource = ref<RepairSparePart[]>([]); 

const role = ref({
  part_name: { required }, 
  price: { required }, 
  qty: { required }, 
  unit: { required }, 
});

const formRules = computed<ValidationArgs>(() => {
  return role;
}); 

const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true, $scope: false });

defineExpose({
  update,
  getValue,
});

onMounted(async () => {
    try {
        sparePartSource.value = props.source || [];
    } catch (e) {}
});

function update(data: RepairSparePart[]) {
    sparePartSource.value = data;
}

async function getValue() {
    try {   
        return sparePartSource.value;
    } catch ( err ) {
        notification.error({ error:err });
    }
}

async function handleAddSparePart(){
    try {
        const valid = await v$.value.$validate();
        if (!valid) {
            toast.error("Please fill in required fields.");
            return;
        }
        const { uuid } = formValue.value;

        formValue.value.total = (Number(formValue.value.price) * Number(formValue.value.qty)) || 0;
        if( !uuid ){
            sparePartSource.value.push({ 
                ...formValue.value, 
                uuid: uuidv4()
            });
            emit("on:save", sparePartSource.value);
        } else {
            const newData = sparePartSource.value?.map((r: RepairSparePart) => {
                if (r.uuid === uuid) {
                    return {
                        ...r,
                        ...formValue.value,
                    };
                } else {
                    return r;
                }
            }) as RepairSparePart[];

            sparePartSource.value = [...newData];
            emit("on:save", sparePartSource.value);
        }
        
        formValue.value = {};
        isModalVisible.value = false;            
    } catch( err ) {
        notification.error({ error:err });
    }
}

async function handleEditSparePart(data:RepairSparePart){
    formValue.value = data;
    isModalVisible.value = true;
}

async function handleDelSparePart(data:RepairSparePart){
    try {
        const result = await notification.deleteConfirm();
        if(!result.isConfirmed) return;

        const { uuid } = data;
        if( !!uuid ){
            sparePartSource.value = sparePartSource.value.filter( (f:RepairSparePart) => f.uuid !== uuid);
        }
        emit("on:save", sparePartSource.value);
    } catch ( err ) {
        notification.error({ error:err })
    }
} 


function open(){
    v$.value.$reset();
    isModalVisible.value = true
}

function close() {
    formValue.value = {};
    isModalVisible.value = false; 
    // v$.value.$reset();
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
  