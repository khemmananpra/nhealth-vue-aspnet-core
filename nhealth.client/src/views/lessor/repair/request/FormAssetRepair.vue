<template>
<NHealthPage :title="$t('repair.title.request.asset')" :on-load="onLoad" :loading="setLoading" >
    <!-- #region success action -->
    <template v-if="!!processAction">
        <div class="row" style="row-gap: .75rem;">
                <h1 class="mb-0 fw-bold text-center" style="font-size: clamp(24px, 2vw, 3.7rem);"
                >{{ !successAction ? $t('repair.text.request_process') : $t('repair.text.request_success') }}
                </h1>
            <Card>
            <template #content>
                <div class="row mx-0">

                    <!-- #region Asset row 1 -->

                    <div class="col-12 col-md-4">
                        <FormField :label="$t('repair.request.type')" :label-class="['fw-bold h4']">
                            <span class="text-description">{{ RequestType }}</span>
                        </FormField>
                    </div>
                    <div class="col-12 col-md-4">
                        <FormField :label="$t('repair.hospital_name')" :label-class="['fw-bold h4']">
                            <span class="text-description">{{ snakeCaseToCapitalCase(infoValue.hospital_name || "-") }}</span>
                        </FormField>
                    </div>
                    <div class="col-12 col-md-4">
                        <FormField :label="$t('repair.work_order')" :label-class="['fw-bold h4']">
                            <span class="text-description">{{ infoValue.work_order_no || "-" }}</span>
                        </FormField>
                    </div>              

                    <!-- #endregion -->
                    
                    <!-- #region Asset row 2 -->
                    <div class="col-12 col-md-4">
                        <FormField :label="$t('repair.code')" :label-class="['fw-bold h4']">
                            <span class="text-description">{{ infoValue.code || "-" }}</span>
                        </FormField>
                    </div>
                    <div class="col-12 col-md-4">
                        <FormField :label="$t('report.asset_name')" :label-class="['fw-bold h4']">
                            <span class="text-description">{{ infoValue.asset_name || '-' }}</span>
                        </FormField>
                    </div>
                    <div class="col-12 col-md-4">
                         <FormField :label="$t('general.ticket_no')" :label-class="['fw-bold h4']">
                             <span class="text-description">{{ infoValue.ticket_no || '-' }}</span>
                         </FormField>
                    </div>
                    <div class="col-12">
                        <FormField :label="$t('repair.cause_of_failure')" :label-class="['fw-bold h4']">
                            <pre class="text-description text-pre" style="min-height: 103px;" >{{ criteriaValue.symptom || '-' }}</pre>
                        </FormField>
                    </div>
                    
                    <!-- #endregion -->

                    <!-- #region Asset row 3 -->
 
                    <!-- #endregion -->

                </div>
                <div class="row" style="row-gap: 8px;">
                    <!-- #region button left -->
                    <div class="col-12 col-sm-6 d-flex justify-content-start align-items-center gap-3">
                        <!--  -->
                        <Button severity="secondary" outlined :label="$t('repair.bn.back_to_repair_service')" @click.prevent="back" />
                    </div>
                    <!-- #endregion -->

                    <!-- #region button right -->      
                    <div class="col-12 col-sm-6 d-flex justify-content-start justify-content-sm-end align-items-center gap-3">
                        <Button severity="secondary" outlined :label="$t('repair.bn.to_repair_history_report')" @click.prevent="router.push({ name: 'lessor-asset-repair-history' })" />
                    </div>
                    <!-- #endregion --> 
                    <!-- <Signature /> -->
                </div>
            </template>
            </Card> 
        </div>
    </template>
    <!-- #endregion -->
    
    <!-- #region request action -->
    <template v-else>
        <div class="row" style="row-gap: 1.25rem;">
            <!-- #region table list repair history -->
            <div class="col-12" v-if="(infoValue?.history || []).length > 0"> 
                <Card>
                    <template #content> 
                        <div class="row">
                            <div class="col-12">
                                <DataTable :value="infoValue.history" paginator size="small" :rows="5" stripedRows tableStyle="min-width: 50rem" id="repair-asset-tb" >
                                    <Column :header="$t('repair.tb.request_date')" field="request_date" :class="['align-top']" style="width: 120px" >
                                        <template #body="{ data }">
                                            <span>{{ moment(data.request_date).format("DD/MM/YYYY") }}</span>
                                        </template>
                                    </Column>
                                    <Column :header="$t('repair.tb.work_order')" field="work_order_no" :class="['align-top']" style="width: 15%" >
                                        <template #body="{ data }">
                                            <span>{{ snakeCaseToCapitalCase(data.work_order_no) }}</span>
                                        </template>                        
                                    </Column>
                                    <Column :header="$t('repair.tb.status')" field="repair_status" :class="['align-top']" style="width: 160px" >
                                        <template #body="{ data }">
                                            <span>{{ snakeCaseToCapitalCase(data.repair_status) }}</span>
                                        </template>                        
                                    </Column>
                                    <Column :header="$t('report.tb.cause_of_failure')" field="symptom" :class="['align-top']" >
                                        <template #body="{ data }">
                                            <pre class="h-100 overflow-hidden" style="font-family: inherit; margin: 0;">{{ snakeCaseToCapitalCase(data.symptom) }}</pre>
                                        </template>
                                    </Column>

                                    <template #header>
                                        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
                                            <span class="text-xl text-900 font-bold">{{ $t('repair.title.tb_history') }}</span> 
                                        </div>
                                    </template>
                                </DataTable>
                            </div> 
                        </div>             
                    </template>
                </Card> 
            </div>
            <!-- #endregion -->

            <!-- #region asset detail -->
            <div class="col-12">
                <Card>
                <template #content>
                    <div class="row mx-0">

                        <!-- #region Asset row 1 -->
                        <div class="col-12 col-md-3">
                        <FormField :label="$t('repair.code')" :label-class="['fw-bold']">
                            <span class="text-description">{{ infoValue.code || "-" }}</span>
                        </FormField>
                        </div>                
                        <div class="col-12 col-md-3">
                        <FormField :label="$t('repair.risk_level')" :label-class="['fw-bold']">
                            <span class="text-description">{{ infoValue.risk_level }}</span>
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

                        <!-- #region Asset row 2 -->
                        <div class="col-12 col-md-3">
                        <FormField :label="$t('report.asset_id')" :label-class="['fw-bold']">
                            <span class="text-description">{{ infoValue.asset_id || '-' }}</span>
                        </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                        <FormField :label="$t('report.asset_name')" :label-class="['fw-bold']">
                            <span class="text-description">{{ infoValue.asset_name || '-' }}</span>
                        </FormField>
                        </div>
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
                        <!-- #endregion -->

                        <!-- #region Asset row 3 -->

                        <div class="col-12 col-md-3">
                        <FormField :label="$t('repair.serial')" :label-class="['fw-bold']">
                            <span class="text-description">{{ infoValue.serial_no || "-" }}</span>
                        </FormField>
                        </div> 
                        <div class="col-12 col-md-3">
                        <FormField :label="$t('repair.request.type')" :label-class="['fw-bold']">
                            <span class="text-description">{{ RequestType }}</span>
                        </FormField>
                        </div>  
                        <div class="col-12 col-md-3">
                        <FormField :label="$t('repair.owner_department')" :label-class="['fw-bold']">
                            <span class="text-description">{{ infoValue.department_name || "-" }}</span>
                        </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                        <FormField :label="$t('repair.warranty')" :label-class="['fw-bold']">
                            <span class="text-description">
                                {{ !!infoValue.warranty_end_date ? `${$t(`repair.${infoValue.warranty}`)} ${moment(infoValue.warranty_end_date).format("DD/MM/YYYY")}` : "-" }}
                            </span>
                        </FormField>
                        </div>
                        <div class="col-12 col-md-3">
                        <FormField :label="$t('repair.hospital_name')" :label-class="['fw-bold']">
                            <span class="text-description">{{ snakeCaseToCapitalCase(infoValue.hospital_name || "-") }}</span>
                        </FormField>
                        </div>

                        <!-- #endregion -->

                    </div>
                </template>
                </Card> 
            </div> 
            <!-- #endregion -->

            <!-- #region repair detail -->
            <div class="col-12">
                <Card>
                    <template #content>
                        <div class="row mx-0">

                            <!-- #region Repair detail row 1 -->

                            <div class="col-12 col-md-4">
                                <FormField :label="$t('repair.request.email')" :label-class="['fw-bold']" path="request_email" v-if="!!userInfo?.username" >
                                    <template #subfixLabel><strong class="text-danger">*</strong></template>
                                    <InputText v-model="(userInfo!.username as any)" :placeholder="$t('repair.request.email', {pre: $t('cm.enter')})" :disabled="!!userInfo?.username" />
                                </FormField>
                                <FormField :label="$t('repair.request.email')" :label-class="['fw-bold']" path="request_email" :vee-validate="v$" v-else >
                                    <InputText v-model="criteriaValue.request_email" :placeholder="$t('repair.request.email', {pre: $t('cm.enter')})" />
                                </FormField>
                            </div> 
                            <div class="col-12 col-md-4">
                                <FormField :label="$t('repair.request.name')" :label-class="['fw-bold']" path="request_name" >
                                    <InputText :value="`${userInfo!.first_name} ${userInfo!.last_name}`" :placeholder="$t('repair.request.name', {pre: $t('cm.enter')})" disabled />
                                </FormField>
                            </div>
                            <div class="col-12 col-md-4">
                                <FormField :label="$t('repair.request.position')" :label-class="['fw-bold']" path="request_position"  >
                                    <InputText :value="userInfo?.user_position" :placeholder="$t('repair.request.position', {pre: $t('cm.enter')})" disabled />
                                </FormField>
                            </div>

                            <!-- #endregion -->

                            <!-- #region Repair detail row 2 -->

                            <div class="col-12 col-md-4">
                                <FormField :label="$t('repair.request.department')" :label-class="['fw-bold']" path="department_name" :vee-validate="v$" >
                                    <Dropdown
                                        v-model="criteriaValue.department_name"
                                        :options="departmentOption"
                                        :placeholder="$t('repair.request.department', { pre: $t('cm.select') })"
                                        :filter="true"
                                        :showClear="true" 
                                        option-label="name"
                                        option-value="name"
                                        style="height: 40px;"
                                        reset-filter-on-hide
                                    />
                                </FormField>
                            </div>
                            <div class="col-12 col-md-4">
                                <FormField :label="$t('repair.urgent_status')" :label-class="['fw-bold']" path="urgent_status" :vee-validate="v$" >
                                    <Dropdown
                                        v-model="criteriaValue.urgent_status"
                                        :options="urgentStatusOption"
                                        :placeholder="$t('repair.urgent_status', { pre: $t('cm.select') })"
                                        :filter="true"
                                        :showClear="true" 
                                        option-label="name"
                                        option-value="code"
                                        style="height: 40px;"
                                        reset-filter-on-hide
                                    />
                                </FormField>             
                            </div>
                            <div class="col-12 col-md-4">
                                <FormField :label="$t('repair.request.phone')" :label-class="['fw-bold']" path="tel_no" :vee-validate="v$" >
                                    <InputText v-model="criteriaValue.tel_no" :placeholder="$t('repair.request.phone', {pre: $t('cm.enter')})" />
                                </FormField> 
                            </div>
                        
                            <!-- #endregion -->  

                            <!-- #region Repair detail row 3 -->

                            <div class="col-12 col-md-4">
                                <FormField :label="$t('repair.contact.name')" :label-class="['fw-bold']" path="contact_name" >
                                    <InputText v-model="criteriaValue.contact_name" :placeholder="$t('repair.contact.name', {pre: $t('cm.enter')})" />
                                </FormField>
                            </div>
                            <div class="col-12 col-md-4">
                                <FormField :label="$t('repair.contact.position')" :label-class="['fw-bold']" path="contact_position"  >
                                    <InputText v-model="criteriaValue.contact_position" :placeholder="$t('repair.contact.position', {pre: $t('cm.enter')})" />
                                </FormField>
                            </div>
                            <div class="col-12 col-md-4">
                                <FormField :label="$t('repair.contact.phone')" :label-class="['fw-bold']" path="contact_tel_no" >
                                    <InputText v-model="criteriaValue.contact_tel_no" :placeholder="$t('repair.contact.phone', {pre: $t('cm.enter')})" />
                                </FormField>
                            </div>

                            <!-- #endregion -->

                            <!-- #region Repair detail row 4 -->

                            <div class="col-12 col-md-4">
                                <FormField :label="$t('repair.building')" :label-class="['fw-bold']" path="request_email" >
                                    <!-- <InputText v-model="criteriaValue.building_name" :placeholder="$t('repair.building', {pre: $t('cm.enter')})" /> -->
                                    <Dropdown
                                        v-model="criteriaValue.building_name"
                                        :options="buildingOption"
                                        :placeholder="$t('repair.building', { pre: $t('cm.choose') })"
                                        :filter="true"
                                        :showClear="true" 
                                        option-label="name"
                                        option-value="name"
                                        style="height: 40px;"
                                        reset-filter-on-hide
                                    /> 
                                </FormField>
                            </div>
                            <div class="col-12 col-md-4">
                                <FormField :label="$t('repair.floor')" :label-class="['fw-bold']" path="request_position"  >
                                    <InputText v-model="criteriaValue.floor" :placeholder="$t('repair.floor', {pre: $t('cm.enter')})" />
                                </FormField>
                            </div>
                            <div class="col-12 col-md-4">
                                <FormField :label="$t('repair.room')" :label-class="['fw-bold']" path="tel_no" >
                                    <InputText v-model="criteriaValue.room" :placeholder="$t('repair.room', {pre: $t('cm.enter')})" />
                                </FormField>
                            </div>

                            <!-- #endregion --> 
                            
                            <!-- #region Repair detail row 5 -->

                            <div class="col-12 col-md-12">
                                <FormField :label="$t('repair.cause_of_failure')" :label-class="['fw-bold']" path="symptom" :vee-validate="v$" >
                                    <!-- <InputText v-model="criteriaValue.contact_tel_no" :placeholder="$t('repair.contact.phone', {pre: $t('cm.enter')})" /> -->
                                    <Textarea class="w-100" v-model="criteriaValue.symptom" :placeholder="`${$t('repair.cause_of_failure', {pre: $t('cm.enter')})}`" :rows="4" />
                                </FormField>
                            </div>

                            <!-- #endregion -->

                        </div>
                    </template>
                </Card> 
            </div> 
            <!-- #endregion -->

            <!-- #region repair upload -->
            <div class="col-12">
            <Card>
                <template #content>
                <div class="row mx-0">
                    <label class="me-3 fw-bold mb-2">Upload file Picture or Video</label>
                    <MyFileUpload
                    ref="fileUploadImageRef"
                    file-type="image"
                    accept-files=".jpg,.jpeg,.png,.pdf,.mp4,.avi,.mov,.gif" 
                    :initial-files="repairFileUpload"
                    :upload-function="onUploadFile"
                    :download-function="repairService.getRepairFile"
                    :max-file-size="1048576 * 25"
                    is-confirm-remove
                    >
                        <template #message> 
                        <span class="text-danger text-center" style="font-size: 0.8em">* Only JPG, PNG, GIF, MP4, AVI, MOV with max size of 25MB</span>
                        </template>

                        <template #buttonDownload="{files}">
                            <div class="d-flex w-100s justify-content-start gap-2">
                                <Button
                                v-if="files.result?.status === 'success' || files.result?.status === 'error'"
                                icon="pi pi-download"
                                rounded
                                outlined 
                                size="small"
                                style="width: 30px !important; height: 30px !important"
                                class="px-0"
                                @click="handleDownloadFile(files.result?.file_result[0]?.uuid)"
                                />
                            </div>
                        </template>
                    </MyFileUpload>
                </div>
                </template>
            </Card>
            </div>
            <!-- #endregion -->
        
        </div>
        <div class="row" style="row-gap: 8px;">
            <!-- #region button left -->
            <div class="col-12 col-sm-6 d-flex justify-content-start align-items-center gap-3">
                <!--  -->
            </div>
            <!-- #endregion -->

            <!-- #region button right -->      
            <div class="col-12 col-sm-6 d-flex justify-content-start justify-content-sm-end align-items-center gap-3"> 
                <Button :label="$t('general.save')" @click.prevent="save" :disabled="processAction" />
                <Button severity="secondary" outlined :label="$t('general.cancel')" @click.prevent="back" />
            </div>
            <!-- #endregion --> 
            <!-- <Signature /> -->
        </div>

    </template>
    <!-- #endregion -->
</NHealthPage>  
</template>
  
<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import Signature from "@/components/content/MySignature.vue";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue"; 
 
import { useNotification } from "@/stores/notification.store";
import { computed, ref } from "vue";
import { useRepairAssetService } from "@/services/repair.service";
import { PmCalWorkOrderManagement, PmCalWorkOrderManagementFileRes, PmCalWorkOrderManagementProcess } from "@/services/model/pm-cal.model";
import moment from "moment";
import { FileUploadImageResItem, Option } from "@/services/model/common.model";
import { useDataOptionService } from "@/services/data-options.service";

import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { useRoute, useRouter } from "vue-router";
import { toastMsg, snakeCaseToCapitalCase } from "@/utils";
import { FileItem } from "@/components/content/interface";
import { useUserService } from "@/services/user.service";
import { useDepartmentService } from "@/services/department.service";
import { Users } from "@/services/model/user.model";
import { RequstRepairAssetReq, RequstRepairAssetRes } from "@/services/model/repair.model";
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const RequestType = "Asset repair";
const notification = useNotification(); 
const toast = toastMsg();
const route = useRoute();
const router = useRouter();
const userService = useUserService();
const departmentService = useDepartmentService();

const infoValue = ref<RequstRepairAssetRes>({});
const criteriaValue = ref<RequstRepairAssetReq>({});
const repairFileUpload = ref<FileItem[]>([]);
const repairService = useRepairAssetService();
const fileUploadImageRef = ref<typeof MyFileUpload | null>(null);

const dataOptionService = useDataOptionService();

const urgentStatusOption = ref<Option[]>([]);
const departmentOption = ref<Option[]>([]); 
const buildingOption = ref<Option[]>([]); 
 
const setLoading = ref<boolean>(false); 
 
const processAction = ref<boolean>(false);
const successAction = ref<boolean>(false);
const userInfo = ref<Users | null>(null);  

const formRules = computed<ValidationArgs>(() => ({
  department_name: { required },
  request_email: { required },
  tel_no: { required }, 
  urgent_status: { required },
  symptom: { required },
}));

const v$ = useVuelidate(formRules, criteriaValue, { $autoDirty: true, $lazy: true, $scope: false });
 

async function onLoad() {
    try { 
        await initial();

        const [
            departmentOptionsRes, 
            urgentStatusOptionsRes,  
            userInfoRes,
            buildingOptionsRes,
        ] = await Promise.all([
            departmentService.getOption(),  
            dataOptionService.getUrgentStatus(),
            userService.getUser(),
            dataOptionService.getBuildings(),
        ]);
    
        urgentStatusOption.value = urgentStatusOptionsRes.data.data;
        departmentOption.value = departmentOptionsRes.data.data; 
        buildingOption.value = buildingOptionsRes.data.data;

        userInfo.value = userInfoRes.data.data;

        if( !!userInfo.value.department_name ) criteriaValue.value.department_name = userInfo.value.department_name || null;
        if( !!userInfo.value.tel_no ) criteriaValue.value.tel_no = userInfo.value.tel_no || null;

        criteriaValue.value.asset_uuid = infoValue.value.uuid;
        criteriaValue.value.request_email = userInfo.value.username;
        criteriaValue.value.department_id = userInfo.value.department_id;

        if( (infoValue.value?.history || []).length > 0 ) {
            notification.info("You have pending repair requests. Please review the list before making a new request.");
        }
    } catch (err) {
      notification.error({ error: err });
    }
}

async function initial(){
    if (!!route.params.code) {
      const { code } = route.params;
      const res = await repairService.getRepairDetail(String(code)).catch(e => console.log(e)) as any;
      
      infoValue.value = res.data.data; 
    }
} 

async function onUploadFile(file: File) {
    return repairService.uploadFile(file)
    .then((res) => {
        const { data: f } = res.data as any;
        // console.log( f );
        return { file_result: [{ ...f, result: true, uuid: f.file_uuid }] };
    })
    .catch(() => ({ file_result: [{ result: false }] }));
}

function handleDownloadFile(uuid: string | null) { 
  void repairService.downloadRepairFile(uuid || "").catch((err) => {
      //console.log(err);
  });
 }

async function save() {  
    const valid = await v$.value.$validate();
    if (!valid) {
        toast.error("Please fill in required fields.");
        return;
    }
 
    const result = await notification.confirm("Are you sure for submit action?"); 
    if( !result.isConfirmed ) return;

    try { 
        handleLoading(true);
        
        const files = fileUploadImageRef.value?.getFiles() as FileItem[];
        
        const fileResult = files.flatMap( (m:FileItem) => {
            const { result:{file_result} } = m; 
            return ( file_result || [] ).flatMap( (m:FileUploadImageResItem) => ({ file_uuid: m?.uuid, file_desc_name: m?.file_name }));;
        });

        const payload = {
            ...criteriaValue.value,
            files: fileResult,
        } as RequstRepairAssetReq & { files: { file_uuid?: string } };

        // console.log( payload );
        
        processAction.value = true;
        repairService.createRequestAsset( payload ).then( ( res: any ) => {
            const { work_order_no, ticket_no } = res.data.data as RequstRepairAssetReq & {work_order_no?: string, ticket_no?: string };

            infoValue.value.work_order_no = work_order_no;
            infoValue.value.ticket_no = ticket_no;
            toast.success( "Request success!" );

            successAction.value = true;
            // back();
        }).catch( err => {
            processAction.value = successAction.value = false;
            notification.error({ error: err });
        });
    } catch ( e ) {
        console.log( e );
    } finally {
        await handleLoading(false);
    }
}

function handleLoading( load: boolean = false ){ 
    // const scrollTop = window.scrollY || document.documentElement.scrollTop;
    return new Promise( r => {
      if( load ){
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setLoading.value = true;
        r( true );
      } else {
        setTimeout( () => {
          setLoading.value = false;
          r( false );
        }, 600 );
        // window.scrollTo({ top: scrollTop, behavior: 'smooth' });
      }    
    })
  
}

async function back(){ 
    void router.push({ name: "lessor-asset-repair" });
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
// .p-calendar.p-calendar-w-btn.p-inputwrapper{
//   border-radius: 4px !important;
// }
#repair-asset-tb table.p-datatable-table th,
#repair-asset-tb table.p-datatable-table td {
  font-size: clamp( 11px, 0.64vw, 14px);
}
#repair-asset-tb table.p-datatable-table td {
  // padding-block: 2px;
  height: auto !important;
}
  #repair-asset-tb{
      .p-paginator .p-paginator-pages .p-paginator-page,
      .p-paginator .p-paginator-first, 
      .p-paginator .p-paginator-prev, 
      .p-paginator .p-paginator-next, 
      .p-paginator .p-paginator-last
       { 
          min-width: 2.2rem;
          height: 2.2rem; 
      }         
  }   
  
</style>
  