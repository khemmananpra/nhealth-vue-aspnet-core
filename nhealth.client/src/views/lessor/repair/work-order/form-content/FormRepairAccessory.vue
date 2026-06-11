<template>
    <Card :class="`section-card ${className}`">
    <template #header>
    <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 w-100">
        <span class="text-sm text-400 font-bolds section-txt-h" v-if="view" >{{$t('cm.list')}}</span> 
        <Button size="small" severity="secondary" icon="pi pi-plus" outlined  :label="$t('repair.bn.add_accessory')" @click.prevent="open" v-else /> 
    </div>
    </template>
    <template #content>
        <div class="row">
            <div class="col-12">
                <div class="container pb-2">
                    <DataTable :value="accessorySource" tableStyle="" :paginator="false" id="wd-tb-accessory" striped-rows  > 
                        <Column field="accessory_name" :header="$t('repair.tb.accessory_name')" />
                        <Column field="brand_name" :header="$t('repair.tb.accessory_brand')" />
                        <Column field="model_name" :header="$t('repair.tb.accessory_model')" />
                        <Column field="serial_no" :header="$t('repair.tb.accessory_sn')" />
                        <Column field="qty" :header="$t('repair.tb.accessory_qty')" class="text-end pe-3">
                            <template #body="{ data }">
                                <span>{{ numberWithComma(data.qty) }}</span>
                            </template>                        
                        </Column>
                        <Column :header="$t('cm.action')" class="text-end" style="width: 100px; text-align: end;">
                            <template #body="{ data }">
                                <div class="w-100 d-inline-flex gap-2 justify-content-end align-items-end" >
                                    <Button 
                                        size="small" icon="pi pi-pencil" outlined severity="success" 
                                        class="tb-bn" style="width: 1.8rem; height: 1.8rem;"
                                        @click.prevent="() => handleEditAccessory(data)" 
                                        v-if="!isView"
                                    />
                                    <Button 
                                        size="small" icon="pi pi-trash" outlined severity="danger" 
                                        class="tb-bn" style="width: 1.8rem; height: 1.8rem;"
                                        @click.prevent="() => handleDelAccressory(data)" 
                                        v-if="!isView" 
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
      :header="$t('repair.title.accessory_create')"
      @update:visible="(e:any) => isModalVisible = e "
      position="top"
      modal
    > 
    <div class="container-xl container-fluid repair-spare-form-layout">
        <div class="row mx-0">
            <div class="col-12 col-md-12">
                <FormField :label="$t('repair.accessory.name')" :label-class="['fw-bold']" path="accessory_name" :vee-validate="v$" >
                    <InputText v-model="formValue.accessory_name" :placeholder="$t('repair.accessory.name', {pre: $t('cm.input')})" />
                </FormField>
            </div>
            <div class="col-12 col-md-6">
                <FormField :label="$t('repair.accessory.brand')" :label-class="['fw-bold']" path="brand_name" >
                    <InputText v-model="formValue.brand_name" :placeholder="$t('repair.accessory.brand', {pre: $t('cm.input')})" />
                </FormField>
            </div>
            <div class="col-12 col-md-6">
                <FormField :label="$t('repair.accessory.model')" :label-class="['fw-bold']" path="model_name" >
                    <InputText v-model="formValue.model_name" :placeholder="$t('repair.accessory.model', {pre: $t('cm.input')})" />
                </FormField>
            </div>
            <div class="col-12 col-md-6">
                <FormField :label="$t('repair.accessory.sn')" :label-class="['fw-bold']" path="serial_no"  >
                    <InputText v-model="formValue.serial_no" :placeholder="$t('repair.accessory.sn', {pre: $t('cm.input')})" />
                </FormField>
            </div>
            <div class="col-12 col-md-6">
                <FormField :label="$t('repair.accessory.qty')" :label-class="['fw-bold']" path="qty" :vee-validate="v$" >
                    <InputNumber v-model="formValue.qty" :placeholder="$t('repair.accessory.qty', {pre: $t('cm.input')})" />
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
import { helpers, required } from "@vuelidate/validators";
import { RepairAccessory } from "@/services/model/repair.model";
import { useNotification } from "@/stores/notification.store";
import { v4 as uuidv4 } from 'uuid';
import InputNumber from "primevue/inputnumber";
import InputText from "primevue/inputtext";

const toast = toastMsg();
const notification = useNotification();
const isModalVisible = ref<boolean>(false); 

const props = defineProps({
  source: { type: Array as PropType<RepairAccessory[]>, default: []  },
  mode: { type: String, default: "view" }, 
  view: { type: Boolean, default: false }, 
  className: { type: String, default: "" }
});

const emit = defineEmits<{
  (e: "on:save", source: any): void | Promise<void>;
}>();
 
const formValue = ref<RepairAccessory>({});
const accessorySource = ref<RepairAccessory[]>([]);

const role = ref({
    accessory_name: { required }, 
    qty: { 
        required,
        valid: helpers.withMessage(
        "Qty should be greater than to zero",
        (value: any, vm: any) => {  
            // console.log( value )
            if( value === undefined || value === null ) return true;
            return (Number(value) > 0);
        }
        ),
    },
}); 

const formRules = computed<ValidationArgs>(() => {
  return role;
}); 

const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true, $scope: false });

const isView = computed<boolean>( () => props.mode === "view" );

defineExpose({
  update,
  getValue,
});

onMounted(async () => {
    try {
        // console.log( props.source );
        accessorySource.value = [...props.source || []];
    } catch (e) {}
});

function update(data: RepairAccessory[]) {
    accessorySource.value = data;
}

async function getValue() {
    try {   
        return accessorySource.value;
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

        if( accessorySource.value.length + 1 > 7 ){
            notification.warn("You can add up to 7 accessory records only.");
            return;
        }

        const { uuid } = formValue.value; 
        if( !uuid ){
            accessorySource.value.push({ 
                ...formValue.value, 
                uuid: uuidv4()
            });
            emit("on:save", accessorySource.value);
        } else {
            const newData = accessorySource.value?.map( (r:RepairAccessory) => { 
                if( r.uuid === uuid){
                    return {
                        ...r,
                        ...formValue.value,
                    }
                } else r; 
            }) as RepairAccessory[]; 
            accessorySource.value = [...newData];
            emit("on:save", accessorySource.value);
        }
        
        formValue.value = {};
        isModalVisible.value = false;            
    } catch( err ) {
        notification.error({ error:err });
    }
}

async function handleEditAccessory(data:RepairAccessory){
    formValue.value = data;
    isModalVisible.value = true;
}

async function handleDelAccressory(data:RepairAccessory){
    try {
        const result = await notification.deleteConfirm();
        if(!result.isConfirmed) return;

        const { uuid } = data;
        if( !!uuid ){
            accessorySource.value = accessorySource.value.filter( (f:RepairAccessory) => f.uuid !== uuid);
            emit("on:save", accessorySource.value);
        }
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

    #wd-tb-accessory {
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
  