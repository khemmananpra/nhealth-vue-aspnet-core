<template> 
    <NHealthPage :title="$t('repair.title.work_order.record')" :on-load="onLoad" :loading="setLoading" > 
        <div class="row" style="row-gap: 1.25rem;"> 
            <!-- #region asset detail -->
            <div class="col-12">
                <Card>
                <template #content>
                    <div class="row mx-0">
                            
                        <!-- #region repair work order 1 -->
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.request.date')" :label-class="['fw-bold']">
                                <span class="text-description">{{ !!infoValue.request_date ? moment(infoValue.request_date).format("DD/MM/YYYY HH:mm") : "-" }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.work_order')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.work_order_no || "-" }}</span>
                            </FormField>
                        </div>                            
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.status')" :label-class="['fw-bold']">
                                <span class="text-description">{{ snakeCaseToCapitalCase(formValue.repair_status || "-") }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.sub_status')" :label-class="['fw-bold']">
                                <span class="text-description">{{ snakeCaseToCapitalCase(formValue.sub_status || "-") }}</span>
                            </FormField>
                        </div>                                                        
                        <!-- #endregion -->

                        <!-- #region repair work order 2 -->
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('report.asset_id')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.asset_id || '-' }}</span>
                            </FormField>
                        </div>                             
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.code')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.code || "-" }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.type_name')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.asset_type_name_en }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('report.category_name')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.category_name_en || "-" }}</span>
                            </FormField>
                        </div>
                        <!-- #endregion -->
                            
                        <!-- #region repair work order 3 --> 
 
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('report.brand_name')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.brand_name_en || '-' }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('report.model_name')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.model_name || "-" }}</span>
                            </FormField>
                        </div>
                        
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.risk_level')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.risk_level }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                                <FormField :label="$t('repair.serial')" :label-class="['fw-bold']">
                                    <span class="text-description">{{ infoValue.serial_no || "-" }}</span>
                                </FormField>
                        </div> 

                        <!-- #endregion -->
                            
                        <!-- #region repair work order 4 -->
                            
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.request.type')" :label-class="['fw-bold']">
                                <span class="text-description">{{ snakeCaseToCapitalCase(infoValue.request_type || "-") }}</span>
                            </FormField>
                        </div>  
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.urgent_status')" :label-class="['fw-bold']">
                                <span class="text-description">{{ snakeCaseToCapitalCase(infoValue.urgent_status || "-") }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.supplier_name')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.supplier || "-" }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.warranty')" :label-class="['fw-bold']">
                                <span class="text-description">
                                    <!-- {{ !!infoValue.warranty_end_date ? moment(infoValue.warranty_end_date).format("YYYY-MM-DD") : "-" }} -->
                                    {{ !!infoValue.warranty_end_date ? `${$t(`repair.${infoValue.warranty}`)} ${moment(infoValue.warranty_end_date).format("DD/MM/YYYY")}` : "-" }}
                                </span>
                            </FormField>
                        </div> 
                            
                        <!-- #endregion -->
                            
                        <!-- #region repair work order 5 -->
                            
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.request.department')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.request_department || "-" }}</span>
                            </FormField>
                        </div>  
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.request.name')" :label-class="['fw-bold']">
                                <span class="text-description">{{ snakeCaseToCapitalCase(infoValue.request_name || "-") }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.contact.name')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.contact_name || "-" }}</span>
                            </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                            <FormField :label="$t('repair.contact.phone')" :label-class="['fw-bold']">
                                <span class="text-description">{{ infoValue.contact_tel_no || "-" }}</span>
                            </FormField>
                        </div> 
                            
                        <!-- #endregion -->
                            
                        <!-- #region repair work order 6 -->
                            
                        <div class="col-12">
                            <FormField :label="$t('repair.cause_of_failure')" :label-class="['fw-bold']">
                                <pre class="text-description text-pre min-h-25" style="min-height: 103px;" >{{ infoValue.symptom || '-' }}</pre>
                            </FormField>
                        </div>
                            
                        <!-- #endregion -->
                            
                        <!-- #region repair work order 7 -->
                            
                        <div class="col-12">
                            <label class="me-3 fw-bold mb-2">{{$t("repair.title.files.evidence")}}</label>
                            <MyFileUpload
                                ref="evidenceFilesRef"
                                file-type="image" 
                                :initial-files="evidenceFiles"
                                :download-function="repairService.getRepairFile"
                                :disabled="true"
                            > 
                                <template #buttonDownload="{files}">
                                    <div class="d-flex w-100s justify-content-start gap-2">
                                        <Button
                                            v-if="files.result?.status === 'success' || files.result?.status === 'error'"
                                            icon="pi pi-download" outlined size="small"
                                            style="width: 1.8rem; height: 1.8rem;" class="px-0"
                                            @click="handleDownloadFile(files.result?.file_result[0]?.uuid)"
                                        />
                                    </div>
                                </template>
                            </MyFileUpload>
                        </div>
                            
                        <!-- #endregion -->
                            
                    </div>
                </template>
                </Card> 
            </div> 
            <!-- #endregion -->  
        
            <!-- #region Accept Detail -->
             <template v-if="(formValue.repair_status !== REPAIR_STATUS.New || pageMode === 'record') || (pageMode === 'view' && formValue.repair_status !== REPAIR_STATUS.New )">
                <div class="col-12" >
                    <!-- #region Section Accept -->
                    <transition name="fade">
                        <Card>
                            <template #content>
                                <FormRepairAccept 
                                    ref="formAcceptRef" 
                                    v-model="formValue"
                                    :info-value="infoValue"
                                    :mode="pageMode" 
                                    :is-process="processRecord" 
                                    :is-view="processView"
                                />
                            </template>
                        </Card>
                    </transition> 
                    <!-- #endregion -->
                </div>
                <div class="col-12"  >
                    <!-- #region Section Location -->
                    <transition  name="fade">
                        <Card v-if="processRecord || processView">
                            <template #content>
                                <FormRepairLocation 
                                    ref="formLocationRef" 
                                    v-model="formValue" 
                                    :mode="pageMode" 
                                    :is-view="processView" 
                                    :info="infoValue"
                                />
                            </template>
                        </Card>
                    </transition>
                    <!-- #endregion -->
                </div>
                <div class="col-12" >
                    <!-- #region Section Quotation -->
                    <transition  name="fade">
                        <Card v-if="processRecord || processView">
                            <template #content>
                                <FormRepairQuotation 
                                    ref="formQuotationRef" 
                                    v-model="formValue" :mode="pageMode" :is-view="processView"
                                />
                            </template>
                        </Card>
                    </transition>
                    <!-- #endregion -->
                </div>
                <div class="col-12" >
                    <!-- #region Section Cost -->
                    <transition  name="fade">
                        <Card v-if="processRecord || processView">
                            <template #content>
                                <FormRepairCost 
                                    ref="formRepairCostRef"
                                    v-model="formValue" :mode="pageMode" :is-view="processView"
                                    :key="keyCost"
                                />
                            </template>
                        </Card>
                    </transition>
                    <!-- #endregion -->
                </div>
                <div class="col-12" >
                    <!-- #region Section Inspection -->
                    <transition  name="fade">
                        <Card v-if="(processRecord || processView) && infoValue.request_type === REQUEST_TYPE.AssetRepair">
                            <template #content>
                                <FormRepairInspection 
                                    ref="formRepairInspectionRef"
                                    v-model="formValue" :mode="pageMode" :is-view="processView"
                                />
                            </template>
                        </Card>
                    </transition>
                    <!-- #endregion -->
                </div>
                <div class="col-12" >
                    <!-- #region Section Summary Result -->
                    <transition  name="fade">
                        <Card v-if="processRecord || processView">
                            <template #content>
                                <FormRepairResultSummary 
                                    ref="formRepairResultSummaryRef" 
                                    v-model="formValue" :mode="pageMode" :is-view="processView" 
                                    :form-loaded="formLoaded" 
                                    :key="keySummary"
                                />
                            </template>
                        </Card>
                    </transition>
                    <!-- #endregion -->
                </div>
             </template>

            

            <!-- #endregion -->
        </div>


        <!-- #region Button action -->
        <div class="row" style="row-gap: 8px;">
            <div class="d-flex w-100 justify-content-between">
                <!-- #region button left -->
                <div class="d-flex justify-content-start align-items-center gap-3">
                    <!-- <template v-if="processNew && pageMode === 'record'">
                        <Button :label="$t('repair.bn.send_to_srm')" severity="danger"  />
                    </template> -->
                </div>
                <!-- #endregion -->
                
                <!-- #region button right -->      
                <div class="d-flex justify-content-start justify-content-sm-end align-items-center gap-3">
                    <template v-if="processRecord && pageMode === 'record'">
                        <Button :label="$t('general.save')"  @click.prevent="save" v-if="permissionRecord" />
                    </template>
                    <template v-if="processNew && pageMode === 'record'">
                        <Button :label="$t('repair.bn.accept')"  @click.prevent="handleAccept" v-if="permissionRecord" />
                    </template>
                    <template v-if="isClosed && (formLoaded.customer_sign_manual_file?.length || 0) < 1">
                        <Button severity="secondary" outlined :label="$t('repair.bn.submit_upload_file_sign_work_order')" @click.prevent="submitUploadSignWorkOrderFile" />
                    </template>
                    <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="back" />
                </div>
                <!-- #endregion --> 
             </div>
                
        </div>  
        <!-- #endregion -->
    </NHealthPage>
    <div class="go-to-top">
        <Button 
            v-show="showButton" 
            @click="scrollToTop"
            icon="pi pi-arrow-up"
        />
        <Button 
            v-show="showButton" 
            @click="scrollToBottom"
            icon="pi pi-arrow-down"
        />
    </div>
</template>
      
<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";

import FormRepairAccept from "./form-content/FormRepairAccept.vue";
import FormRepairLocation from "./form-content/FormRepairLocation.vue";
import FormRepairQuotation from "./form-content/FormRepairQuotation.vue";
import FormRepairCost from "./form-content/FormRepairCost.vue";
import FormRepairResultSummary from "./form-content/FormRepairResultSummary.vue";

import { useNotification } from "@/stores/notification.store";
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useRepairAssetService } from "@/services/repair.service";
import moment from "moment";

import { useRoute, useRouter } from "vue-router";
import { toastMsg, snakeCaseToCapitalCase } from "@/utils";
import { FileItem } from "@/components/content/interface";
import { AssetRepairWorkOrderFilesRes, RepairWorkOrderRecordReq, RepairWorkOrderRes, RequstRepairAssetReq } from "@/services/model/repair.model"; 
import Button from "primevue/button";
import FormRepairInspection from "./form-content/FormRepairInspection.vue";
import { useUserStore } from "@/stores/user.store";
import { v4 as uuidv4 } from 'uuid';

const REPAIR_STATUS = {
    New: "new",
    Open: "open",
    Close: "close",
    InProcess: "in_process",
    Repairing: "repairing",
    VendorRepair: "vendor_repair",
    Cancel: "cancel", 
    Cannot: "cannot", 
};

const REQUEST_TYPE = {
    AssetRepair: "asset repair",
    ComponentRepair: "component repair",
}

const STATUS_NOTINPROCESS = [REPAIR_STATUS.New, REPAIR_STATUS.Close, REPAIR_STATUS.Cancel, REPAIR_STATUS.Cannot];
const STATUSFORVIEW = [REPAIR_STATUS.Close, REPAIR_STATUS.Cancel, REPAIR_STATUS.Cannot];
const STATUSFORCLOSE = [REPAIR_STATUS.Close, REPAIR_STATUS.Cannot];
 
const userStrore = useUserStore();
const notification = useNotification(); 
const toast = toastMsg();
const route = useRoute();
const router = useRouter();

const keySummary = ref<string>( uuidv4() ); 
const keyCost = ref<string>( uuidv4() ); 
// const userService = useUserService();
// const departmentService = useDepartmentService();

const pageMode = ref<string>("view");

const infoValue = ref<RepairWorkOrderRes & { warranty?: string | null }>({});
const formLoaded = ref<RepairWorkOrderRecordReq>({});
const formValue = ref<RepairWorkOrderRecordReq>({});
const repairService = useRepairAssetService();


const evidenceFiles = ref<FileItem[]>([]);
const evidenceFilesRef = ref<typeof MyFileUpload | null>(null);

const formAcceptRef = ref<typeof FormRepairAccept | null>(null);
const formLocationRef = ref<typeof FormRepairLocation | null>(null);
const formQuotationRef = ref<typeof FormRepairQuotation | null>(null);
const formRepairCostRef = ref<typeof FormRepairCost | null>(null);
const formRepairInspectionRef = ref<typeof FormRepairInspection | null>(null);
const formRepairResultSummaryRef = ref<typeof FormRepairResultSummary | null>(null);

const setLoading = ref<boolean>(false); 

const permissionRecord = computed<boolean>(() => userStrore.isPermission('portal_repair_work_order_engineer') );

const processNew = computed<boolean>(() => formValue.value.repair_status === REPAIR_STATUS.New );
const processRecord = computed<boolean>(() => !STATUS_NOTINPROCESS.includes( formValue.value.repair_status || '' ) );
const processView = computed<boolean>(() => ( STATUSFORVIEW.includes( formValue.value.repair_status || '' ) || pageMode.value === 'view' ) );
const isClosed = computed<boolean>( () => STATUSFORCLOSE.includes(formValue.value.repair_status || '') );

const showButton = ref(false);

// ตรวจจับการ scroll
const handleScroll = () => {
    const maxScrollY = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    showButton.value = window.scrollY > 100 && window.scrollY < (maxScrollY - 65); // แสดงปุ่มเมื่อเลื่อนลงเกิน 100px
};
 
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
}; 
 
const scrollToBottom = () => {
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}; 

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

async function onLoad() {
    try { 
        await initial();

    } catch (err) {
      notification.error({ error: err });
    }
}

async function initial(){
    if (!!route.params.code) {
        const { code } = route.params;
        const res = await repairService.getAssetRepairWorkOrder(String(code)).catch(e => console.log(e)) as any;
        
        infoValue.value = res.data.data; 

        const files = (infoValue.value.files || []).map( (m:AssetRepairWorkOrderFilesRes) => ({ 
        result: {
            status: "default",
            file_result: [
            {
                ...m,
                uuid: m.file_uuid,
                result: true,
                file_name: m.file_name,
                file_desc_name: m.file_desc_name,
            },
            ],
        }, 
        }));

        evidenceFiles.value = files;

        // formValue.value.repair_status = infoValue.value.repair_status;
        // formValue.value.sub_status = infoValue.value.sub_status;

        const resValue = await repairService.getAssetRepairWorkOrderRecord(String(code)).catch(e => console.log(e)) as any;
        formValue.value = formLoaded.value = resValue.data.data;
 
    }

    pageMode.value = !!route.params.mode ? String(route.params.mode) : pageMode.value;
}

function handleDownloadFile(uuid: string | null) { 
  void repairService.downloadRepairFile(uuid || "").catch((err) => {
      //console.log(err);
  });
}

async function save() {  
    try {         
        //#region accept data
        const acceptData = await formAcceptRef.value?.getValue();
        // if( !acceptData ) return;
        //#endregion

        //#region location data
        const locationData = await formLocationRef.value?.getValue();
        // if( !locationData ) return;
        //#endregion

        //#region quotation data
        const quotationData = await formQuotationRef.value?.getValue();
        // if( !quotationData ) return; 
        //#endregion

        //#region cost data
        const costData = await formRepairCostRef.value?.getValue();
        // console.log( costData ); 
        // if( !costData ) return; 
        //#endregion

        //#region cost data
        const { payload:resultSummaryData }    = await formRepairResultSummaryRef.value?.getValue();
        // if( !resultSummaryData ) return; 
        //#endregion
        if( !acceptData || !locationData || !costData || !resultSummaryData || !quotationData ) {
            toast.error("Please fill in required fields.");
            // toast.error("Submission unsuccessful: Some required fields are missing or incorrect.");
            return;
        }
        const result = await notification.confirm("Are you sure for save action?"); 
        if( !result.isConfirmed ) {
            handleLoading(false);
            return;
        }
        handleLoading(true);

        if( resultSummaryData.cannot_repair === "y" ) {
            const inspRes = await repairService.getRepairHasInspection(resultSummaryData.uuid);
            const insp = inspRes.data.data;

            const inspConfirm = !!insp ? await notification.confirm(`If Status "Cannot" system will remove the inspection transaction.\nAre you sure you want to proceed?`) : null; 
            if( !!insp && !inspConfirm?.isConfirmed ) return; 
        }  

        // ...formValue.value,
        const payload = {
            ...acceptData, 
            ...locationData,
            ...quotationData,
            ...costData,
            ...resultSummaryData
        };

        // console.log( payload );
        repairService.recordAssetRepairWorkOrder( payload ).then( async ( res: any ) => {
            const dataRes = res.data.data;
            formValue.value.fail_in_use = formValue.value.fail_in_use === "y";
            formValue.value.cancel_work_order = formValue.value.cancel_work_order === "y";
            formValue.value.cannot_repair = (formValue.value.cannot_repair === "y" && !formValue.value.cancel_work_order);
            formValue.value = { ...formValue.value, ...payload, ...dataRes };
            toast.success( "Save success!" );
            // successAction.value = true;

            // console.log(`[DEBUG] After save, repair_status is: "${formValue.value.repair_status}"`);
            // console.log(`[DEBUG] Checking if status is in STATUSFORVIEW:`, STATUSFORVIEW);

            if( STATUSFORVIEW.includes(formValue.value.repair_status || "") ) {
                // console.log('[DEBUG] Status is in STATUSFORVIEW. Re-rendering component...', formValue.value.repair_status);
                await onLoad();
                // Refresh FormRepairResultSummary component
                // formRepairResultSummaryRef.value?.$forceUpdate?.();
                setTimeout( async () => {
                    keySummary.value = uuidv4();
                    keyCost.value = uuidv4();
                    // console.log(`[DEBUG] New key for Summary: ${keySummary.value}`);
                    await handleLoading(false, 1000); 
                    pageMode.value = 'view';
                }, 200 );
            } else {
                // console.log('[DEBUG] Status is NOT in STATUSFORVIEW. Skipping component re-render.');
                handleLoading(false); 
            } 
        }).catch( err => {
            // successAction.value = false;
            console.log( err );
            notification.error({ error: err });
            handleLoading(false); 
        });
    } catch ( e ) {
        console.log( e );
        handleLoading(false);
    } finally {
        
    }
}

async function handleAccept() {
    try {
        const acceptData = await formAcceptRef.value?.getValue();
        if (!acceptData) {
            toast.error("Please fill in required fields.");
            return;
        }

        const result = await notification.confirm("Are you sure for accept work order?"); 
        if( !result.isConfirmed ) return;

        handleLoading(true);
        const res = await repairService.acceptAssetRepairWorkOrder( acceptData );

        const dataRes = res.data.data;
        formValue.value = {...formValue.value, ...acceptData, ...dataRes};

        // console.log( formValue.value );
        formAcceptRef.value?.update(formValue.value);
    } catch(err:any) {
        notification.error({ error: err });
    } finally {
        handleLoading(false);
    }
}

async function handleAddSpare( data:RepairWorkOrderRecordReq ) {
    console.log( data );
    formRepairCostRef.value?.update(data);
}

function handleLoading( load: boolean = false, delay = 699 ){ 
    // const scrollTop = window.scrollY || document.documentElement.scrollTop;
    return new Promise( r => {
      if( load ){
        // window.scrollTo({ top: 0, behavior: 'smooth' });
        setLoading.value = true;
        r( true );
      } else {
        setTimeout( () => {
          setLoading.value = false;
          r( false );
        }, delay );
        // window.scrollTo({ top: scrollTop, behavior: 'smooth' });
      }    
    });
}


async function submitUploadSignWorkOrderFile(){
   try {         
        const resultUpload = await formRepairResultSummaryRef.value?.getUploadFile();
        // if( !resultSummaryData ) return; 
        //#endregion
        if( !resultUpload ) {
            toast.error("Please fill in required fields.");
            return;
        }
        const result = await notification.confirm("Are you sure for submit upload sign work order file?"); 
        if( !result.isConfirmed ) return;

        handleLoading(true);

        // ...formValue.value,
        const payload = {
            repair_history_uuid: resultUpload.uuid,
            files: resultUpload.customer_sign_manual_file,
        };

        // console.log( payload );
        repairService.submitUploadSignWorkOrder( payload ).then( async () => { 
            await onLoad();
            keySummary.value = uuidv4();
            keyCost.value = uuidv4();
        }).catch( err => {
            // successAction.value = false;
            console.log( err );
            notification.error({ error: err });
        });
    } catch ( e ) {
        console.log( e );
    } finally {
        handleLoading(false);
    }
}


async function back(){ 
    void router.push({ name: "lessor-asset-repair-work-order" });
} 


  
</script>

<style lang="scss">
.field-not-empty > :first-child,
.this-field-not-empty
{
    /* styles ที่ต้องการ */
    border: 1px solid red;
}

.p-button.p-component.p-button-icon-only.p-datepicker-trigger{
  border-radius: 4px;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}
.p-calendar-w-btn .p-inputtext {
  border-radius: 4px;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

.fade-enter-active, .fade-leave-active {
    transition: opacity 0.5s;
}
.fade-enter-from, .fade-leave-to {
    opacity: 0;
}   
.p-calendar-disabled input:disabled {
    border-right: 1px solid #b3b3b3 !important;
}

.go-to-top {
  position: fixed;
//   bottom: 60px;
//   right: clamp(20px, 9vw, 15rem);
  bottom: 5px;
  right: clamp(-4px, 0.7vw, 12rem);
//   right: clamp(20px, 2vw, 5rem);
  padding: 10px 15px;
  font-size: 16px;
//   width: 2.8rem !important;
//   height: 2.8rem !important;
  color: white;
  display: flex;
  flex-direction: column;
  row-gap: 4px;
  button{
    background-color: #1557b7;
    border: none;
    border-radius: 50%;    
    box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.2);
    width: 2.5rem !important;
    height: 2.5rem !important;
  }

  cursor: pointer;
  transition: opacity 0.3s ease-in-out;
  z-index: 999
}

.go-to-top button:hover {
  background-color: #0056b3;
}
</style>
