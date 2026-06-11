<template>
    <div class="row bg-inside" id="work-order-repair-record-external-delivery" style="background-color: #06060678;">
        <!-- #region Delivery Date -->
        <div class="col-12 col-md-6 col-lg-4">
            <FormField 
                :label="$t('repair.delivery_date')" 
                :label-class="['fw-bold']" 
                path="delivery_date"
                :vee-validate="v$"
            >
            <span class="text-disabled" v-if="isView">{{ !!modelValue.delivery_date ? moment(modelValue.delivery_date).format("DD/MM/YYYY HH:mm") : "-" }}</span> 
            <Calendar v-else
                :modelValue="modelValue.delivery_date"
                @update:modelValue="updateValue('delivery_date', $event)"
                date-format="dd/mm/yy" 
                :placeholder="$t('repair.delivery_date', {pre: $t('cm.choose')})"
                :disabled="isView"
                :class="[{ 'p-invalid' : v$['delivery_date'].$invalid }]"
                show-icon
                hour-format="24"
                show-time
            />
            </FormField>
        </div>         
        <!-- #endregion -->

        <!-- #region Vendor info -->

        <div class="col-12 col-md-6 col-lg-8">
            <FormField :label="$t('repair.vendors.name')" :label-class="['fw-bold']" >
                <span class="text-disabled" v-if="isView">{{ modelValue.repair_vendor_name || "-" }}</span> 
                <InputText v-else
                    :value="modelValue.repair_vendor_name" 
                    :placeholder="$t('repair.vendors.name', {pre: $t('cm.input')})" disabled 
                />
            </FormField>
        </div>

        <div class="col-12 col-md-6 col-lg-8">
            <FormField :label="$t('repair.vendors.addr')" :label-class="['fw-bold']" >
                <span class="text-disabled" >{{ modelValue.vendor_addr || "-" }}</span> 
                <!-- <InputText v-else
                    :value="modelValue.vendor_addr" 
                    :placeholder="$t('repair.vendors.addr', {pre: $t('cm.input')})" disabled 
                /> -->
            </FormField>
        </div> 

        <div class="col-12 col-md-6 col-lg-4">
            <FormField :label="$t('repair.vendors.tel')" :label-class="['fw-bold']" >
                <span class="text-disabled" v-if="isView">{{ modelValue.vendor_tel || "-" }}</span>
                <InputText v-else
                    :value="modelValue.vendor_tel" 
                    :placeholder="$t('repair.vendors.tel', {pre: $t('cm.input')})" disabled 
                />
            </FormField>
        </div>

        <!-- #endregion -->

        <!-- #region contact -->

        <div class="col-12 col-lg-4">
            <FormField 
                :label="$t('repair.contact.name')" 
                :label-class="['fw-bold']"
                path="delivery_contact_name"
                :vee-validate="v$"
            >
                <span class="text-disabled" v-if="isView">{{ modelValue.delivery_contact_name || "-" }}</span> 
                <InputText v-else
                    :modelValue="modelValue.delivery_contact_name"
                    @update:modelValue="updateValue('delivery_contact_name', $event)"                     
                    :placeholder="$t('repair.contact.name', {pre: $t('cm.input')})"
                    :class="[{ 'p-invalid' : v$['delivery_contact_name'].$invalid }]"
                />
            </FormField>
        </div>
        <div class="col-12 col-lg-4">
            <FormField 
                :label="$t('repair.contact.phone')"
                :label-class="['fw-bold']"
                path="delivery_contact_tel"
                :vee-validate="v$"
            >
                <span class="text-disabled" v-if="isView">{{ modelValue.delivery_contact_tel || "-" }}</span> 
                <InputText v-else 
                    :modelValue="modelValue.delivery_contact_tel"
                    @update:modelValue="updateValue('delivery_contact_tel', $event)"                     
                    :placeholder="$t('repair.contact.phone', {pre: $t('cm.input')})"
                    :class="[{ 'p-invalid' : v$['delivery_contact_tel'].$invalid }]"
                />
            </FormField>
        </div>
        <div class="col-12 col-lg-4">
            <FormField
                :label="$t('repair.contact.email')"
                :label-class="['fw-bold']"
                path="delivery_contact_email"
                :vee-validate="v$"
            >
                <span class="text-disabled" v-if="isView">{{ modelValue.delivery_contact_email || "-" }}</span> 
                <InputText v-else 
                    :modelValue="modelValue.delivery_contact_email"
                    @update:modelValue="updateValue('delivery_contact_email', $event)"                     
                    :placeholder="$t('repair.contact.email', {pre: $t('cm.input')})"
                    :class="[{ 'p-invalid' : v$['delivery_contact_email'].$invalid }]"
                />
            </FormField>
        </div>

        <!-- #endregion -->

        <!-- #region Deliver info -->
        <div class="col-12 col-lg-4"> 
            <FormField 
                :label="$t('repair.delivery_by')"
                :label-class="['fw-bold']" 
                path="delivery_by"
                :vee-validate="v$"
            >
                <span class="text-disabled" v-if="isView">{{ snakeCaseToCapitalCase( modelValue.delivery_by  || "-" ) }}</span>  
                <Dropdown  v-else
                    :modelValue="modelValue.delivery_by"
                    @update:modelValue="updateValue('delivery_by', $event)"                    
                    :options="repairDeliveryByOptions"
                    :placeholder="$t('cm.value', { pre: $t('cm.choose') })"
                    :filter="false"
                    option-label="name"
                    option-value="code"
                    style="height: 40px;"
                    reset-filter-on-hide
                    class="rounded-0"
                    :class="[{ 'p-invalid' : v$['delivery_by'].$invalid }]"
                />
            </FormField>
        </div>

        <div class="col-12 col-lg-8"> 
            <FormField :label="$t('repair.delivery_detail')" :label-class="['fw-bold']" class="position-relative" >
                <span class="text-disabled" v-if="isView">{{ modelValue.delivery_by_detail || "-" }}</span> 
                <InputText v-else
                    :modelValue="modelValue.delivery_by_detail"
                    @update:modelValue="updateValue('delivery_by_detail', $event)"                     
                    :placeholder="$t('repair.delivery_detail', {pre: $t('cm.input')} )" 
                    :disabled="!deliveryByLogisticArgent"
                    :maxlength="50"
                />
                <template #info>
                    <span style="position: absolute; bottom: -12px; right: 4px;">{{ modelValue.delivery_by_detail?.length || 0 }}/50</span>
                </template>
            </FormField>
            <!-- <FormField :label="$t('repair.delivery_detail')" :label-class="['fw-bold']" path="delivery_by_detail" :vee-validate="v$" v-else >
                <span class="text-disabled" v-if="isView">{{ modelValue.delivery_by_detail || "-" }}</span> 
                <InputText v-else
                    :modelValue="modelValue.delivery_by_detail"
                    @update:modelValue="updateValue('delivery_by_detail', $event)"                     
                    :placeholder="$t('repair.delivery_detail', {pre: $t('cm.input')} )" 
                    :disabled="!deliveryByLogisticArgent"
                />
            </FormField> -->
        </div>

        <div class="col-12 col-lg-12"> 
            <FormField :label="$t('repair.title.accessory')" :label-class="[`fw-bold`]" >
                <FormRepairAccessory 
                    @on:save="(res) => updateValue('accessories', res)" 
                    :source="modelValue.accessories || []" 
                    :mode="mode" :view="isView" 
                />
            </FormField> 
        </div>

        <div class="col-12 col-lg-12"> 
            <FormField 
                :label="$t('cm.upload_document')" 
                :label-class="[`fw-bold ${isCompletedManual ? 'required' : ''}`]"
                path="delivery_files"
                :vee-validate="v$"
            > 
            <MyFileUpload
                ref="quotationFilesRef"
                file-type="image" 
                accept-files=".jpg,.jpeg,.png,.pdf"
                :initial-files="uploadFiles"
                :download-function="repairService.getRepairFile" 
                :upload-function="onUploadFile" 
                :max-file-size="1048576 * 3"
                is-confirm-remove
                :disabled="isView"
                @on:file-update="uploaded"
                :class-name="{ 'border p-component p-invalid' : v$['delivery_files'].$invalid }"
            > 
                <template #message> 
                    <span class="text-danger text-center" style="font-size: 0.8em">* Maximum upload size 3 MB. per item.</span>
                    <span class="text-danger text-center" style="font-size: 0.8em">* JPG, PNG, PDF</span>
                </template>

                <template #customContent="{file, files, remove, removeCall, preview}">  
                    <DataTable 
                        responsive-layout="scroll" scrollable scrollHeight="400px" class="p-datatable-small" 
                        id="delivery-tb-files" 
                        :value="files" editMode="cell" @cell-edit-complete="onCellEditDocumentFile" 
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
                        <template #body="{ data, field }">
                        {{ getFileDescription(data) }}
                        </template>
                        <template #editor="{ data, field }" v-if="!isView"> 
                            <InputText 
                                v-model="data.result.file_result[0][field]"
                                style="height: 34px; width: 100%;" 
                                autofocus 
                                :placeholder="data.original_file?.name"
                            />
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
                                    v-if="(f.result?.status === 'success' || f.result?.status === 'error') && !isView"
                                    icon="pi pi-times" 
                                    outlined size="small" severity="danger"
                                    style="width: 1.8rem; height: 1.75rem;" class="px-0"
                                    @click="quotationFilesRef?.beforeRemoveFile(index, f, files, removeCall)"
                                />                                
                            </div>
                        </template>
                    </Column>
                    </DataTable> 
                </template> 
            </MyFileUpload>
            </FormField>
        </div>

        <div class="col-12 col-sm-12">
            <FormField :label="$t('repair.sign_option')" :label-class="['fw-bold']" >
                <div class="d-flex flex-wrap" style="gap: 4.75rem; row-gap: .75rem;">
                <template v-for="(opt, index) of SIGNOPTIONDATA">
                    <div class="d-flex align-items-center gap-2" style="height: 40px;">
                        <RadioButton  
                            :modelValue="modelValue.delivery_online_sign"
                            @update:modelValue="updateValue('delivery_online_sign', $event)"                              
                            :input-id="`${opt.name}-${index}-delivery`" 
                            :name="opt.name" 
                            :value="opt.value"
                            :disabled="isView"
                        />
                        <label :for="`${opt.name}-${index}-delivery`" class="ml-2 pointer"> {{ $t(`repair.${opt.name}`) }}</label>
                        <Button 
                            v-if="opt.value === 'n'"
                            severity="secondary" outlined :label="$t('repair.bn.download_pdf')" 
                            @click.prevent="downloadPDF"
                        />
                    </div>
                </template> 
                </div>
            </FormField>
        </div>

        <!-- #endregion -->


        <transition name="slide" appear>
            <template v-if="modelValue.delivery_online_sign === 'y'">
                <div class="col-12 col-lg-12 bg-inside px-0">
                    <div class="row mx-0"> 
                        <!-- #region Delivey Sign -->
                        <div class="col-12">
                            <div style="display: flex; align-items: center; text-align: center; margin: 20px 0;">
                                <hr style="flex: 1; border: none; border-top: 5px solid #000000;" />
                                <span style="padding: 0 10px; color: #666; font-weight: bold; font-size: 16px;">Delivery</span>
                                <hr style="flex: 1; border: none; border-top: 5px solid #000000;" />
                            </div>
                        </div>
                        <div class="col-12 col-lg-6">
                            <div class="col-12">
                                <FormField 
                                    row-column
                                    :label="$t('repair.delivery.deliver_sign')" 
                                    :label-class="[`fw-bold ${isCompleted ? 'required' : ''}`]"
                                    path="delivery_deliver_signature"
                                    :vee-validate="v$"
                                > 
                                    <MySignatureField 
                                        @on:save="(sign:any) => updateValue('delivery_deliver_signature', sign)" 
                                        :signature="modelValue?.delivery_deliver_signature || ''"
                                        :view="isView"
                                        :class-name="v$['delivery_deliver_signature'].$invalid ? 'border p-invalid' : ''"
                                    />
                                </FormField>                        
                            </div>
                            <div class="col-12">
                                <FormField
                                    row-column
                                    :label="$t('repair.delivery.deliver_name')" 
                                    :label-class="['fw-bold']"
                                    path="delivery_deliver_signature_name"
                                    :vee-validate="v$"
                                > 
                                    <span class="text-disabled" v-if="isView">{{ modelValue.delivery_deliver_signature_name || "-" }}</span> 
                                    <InputText v-else 
                                        :modelValue="modelValue.delivery_deliver_signature_name"
                                        @update:modelValue="updateValue('delivery_deliver_signature_name', $event)"                     
                                        :placeholder="$t('repair.delivery.deliver_name', {pre: $t('cm.input')})"
                                        :class="[{ 'p-invalid' : v$['delivery_deliver_signature_name'].$invalid }]"
                                    />
                                </FormField>                        
                            </div>
                            <div class="col-12">
                                <FormField 
                                    row-column                                
                                    :label="$t('repair.sign_date')" 
                                    :label-class="['fw-bold']"
                                    path="delivery_deliver_signature_date"
                                    :vee-validate="v$"
                                >
                                    <span class="text-disabled" v-if="isView">{{ !!modelValue.delivery_deliver_signature_date ? moment(modelValue.delivery_deliver_signature_date).format("DD/MM/YYYY HH:mm") : "-" }}</span>
                                    <Calendar v-else
                                        :modelValue="modelValue.delivery_deliver_signature_date"
                                        @update:modelValue="updateValue('delivery_deliver_signature_date', $event)"
                                        date-format="dd/mm/yy" 
                                        :placeholder="$t('repair.sign_date', {pre: $t('cm.choose')})"
                                        :disabled="isView"
                                        :class="[{ 'p-invalid' : v$['delivery_deliver_signature_date'].$invalid }]"
                                        show-icon
                                        hour-format="24"
                                        show-time
                                    />
                                </FormField>                       
                            </div>
                        </div>
                        <!-- #endregion -->

                        <!-- #region Customer Sign -->
                        <div class="col-12 col-lg-6">
                            <div class="col-12"> 
                                <FormField 
                                    row-column
                                    :label="$t('repair.delivery.customer_sign')" 
                                    :label-class="[`fw-bold ${isCompleted ? 'required' : ''}`]"
                                    path="delivery_customer_signature"
                                    :vee-validate="v$"
                                > 
                                    <MySignatureField 
                                        @on:save="(sign:any) => updateValue('delivery_customer_signature', sign)" 
                                        :signature="modelValue?.delivery_customer_signature || ''"
                                        :view="isView"
                                        :class-name="v$['delivery_customer_signature'].$invalid ? 'border p-invalid' : ''"
                                    />
                                </FormField>                        
                            </div>
                            <div class="col-12">
                                <FormField 
                                    row-column
                                    :label="$t('repair.delivery.customer_name')"
                                    :label-class="['fw-bold']"
                                    path="delivery_customer_signature_name"
                                    :vee-validate="v$"
                                >  
                                    <span class="text-disabled" v-if="isView">{{ modelValue.delivery_customer_signature_name || "-" }}</span>
                                    <InputText v-else
                                        :modelValue="modelValue.delivery_customer_signature_name"
                                        @update:modelValue="updateValue('delivery_customer_signature_name', $event)"                     
                                        :placeholder="$t('repair.delivery.customer_name', {pre: $t('cm.input')})"
                                        :class="[{ 'p-invalid' : v$['delivery_customer_signature_name'].$invalid }]"
                                    />
                                </FormField>                        
                            </div>
                            <div class="col-12">
                                <FormField :label="$t('repair.sign_date')" row-column
                                    :label-class="['fw-bold']"
                                    path="delivery_customer_signature_date"
                                    :vee-validate="v$"
                                > 
                                    <span class="text-disabled" v-if="isView">{{ !!modelValue.delivery_customer_signature_date ? moment(modelValue.delivery_customer_signature_date).format("DD/MM/YYYY HH:mm") : "-" }}</span>    
                                    <Calendar v-else
                                        :modelValue="modelValue.delivery_customer_signature_date"
                                        @update:modelValue="updateValue('delivery_customer_signature_date', $event)"
                                        date-format="dd/mm/yy" 
                                        :placeholder="$t('repair.sign_date', {pre: $t('cm.choose')})"
                                        :disabled="isView"
                                        :class="[{ 'p-invalid' : v$['delivery_customer_signature_date'].$invalid }]"
                                        show-icon
                                        hour-format="24"
                                        show-time
                                    />
                                </FormField>                       
                            </div>
                        </div> 
                        <!-- #endregion -->
                    </div>
                    <div class="row mx-0">
                        <!-- #region Return Date -->
                        <div class="col-12">
                            <div style="display: flex; align-items: center; text-align: center; margin: 20px 0;">
                                <hr style="flex: 1; border: none; border-top: 5px solid #000000;" />
                                <span style="padding: 0 10px; color: #666; font-weight: bold; font-size: 16px;">Return</span>
                                <hr style="flex: 1; border: none; border-top: 5px solid #000000;" />
                            </div>
                        </div>
                        <div class="col-12 col-lg-6">
                            <FormField :label="$t('repair.return_date')" row-column
                                    :label-class="[`fw-bold ${isCompleted ? 'required' : ''}`]"
                                    path="return_date"
                                    :vee-validate="v$"
                                >                             
                                <span class="text-disabled" v-if="isView">{{ !!modelValue.return_date ? moment(modelValue.return_date).format("DD/MM/YYYY HH:mm") : "-" }}</span>    
                                <Calendar v-else
                                    :modelValue="modelValue.return_date"
                                    @update:modelValue="updateValue('return_date', $event)"
                                    date-format="dd/mm/yy" 
                                    :placeholder="$t('repair.return_date', {pre: $t('cm.choose')})"
                                    :disabled="isView"
                                    :class="[{ 'p-invalid' : v$['return_date'].$invalid }]"
                                    show-icon
                                    hour-format="24"
                                    show-time
                                />
                            </FormField>
                        </div>
                        <!-- #endregion -->
                    </div>
                    <div class="row mx-0">
                        <!-- #region Receive info -->
                        <div class="col-12 col-lg-6">
                            <FormField :label="$t('repair.received_name')" :label-class="['fw-bold']"  > 
                                <InputText 
                                    :value="`${userValue.first_name} ${userValue.last_name}`"                    
                                    :placeholder="$t('repair.received_name', {pre: $t('cm.input')})"
                                    disabled
                                />
                            </FormField>
                        </div>
                        <div class="col-12 col-lg-6">
                            <FormField :label="$t('repair.received_department')" :label-class="['fw-bold']"  >
                                <InputText  
                                    :value="`${userValue.department_name}`"                    
                                    :placeholder="$t('repair.received_department', {pre: $t('cm.input')})"
                                    disabled
                                />
                            </FormField>
                        </div>
                        <div class="col-12 col-lg-12">
                            <FormField :label="$t('repair.return_remark')" :label-class="['fw-bold']"  >
                                <div class="text-description text-pre" style="min-height: 103px; line-height: 1.454;" v-html="modelValue.repair_remark || '-'" v-if="isView"></div>
                                <Textarea class="w-100" v-else
                                    :modelValue="modelValue.return_remark"
                                    @update:modelValue="updateValue('return_remark', $event)"              
                                    :placeholder="$t('repair.return_remark', {pre: $t('cm.input')})"
                                    :rows="3" 
                                /> 
                            </FormField>
                        </div>
                        <!-- #endregion -->
                    </div>
                    <div class="row mx-0"> 
                        <!-- #region Return Sign -->
                        <div class="col-12 col-lg-6">
                            <div class="col-12">
                                <FormField row-column 
                                    :label="$t('repair.return.sign')" 
                                    :label-class="[`fw-bold ${isCompleted ? 'required' : ''}`]"
                                    path="return_signature"
                                    :vee-validate="v$"
                                >                                     
                                    <MySignatureField 
                                        @on:save="(sign:any) => updateValue('return_signature', sign)" 
                                        :signature="modelValue?.return_signature || ''"
                                        :view="isView"
                                        :class-name="v$['return_signature'].$invalid ? 'p-invalid' : ''"
                                    />
                                </FormField>                        
                            </div>
                            <div class="col-12">
                                <FormField row-column 
                                    :label="$t('repair.return.name')" 
                                    :label-class="[`fw-bold ${isCompleted ? 'required' : ''}`]"
                                    path="return_signature_name"
                                    :vee-validate="v$"
                                >
                                    <span class="text-disabled" v-if="isView">{{ modelValue.return_signature_name || "-" }}</span>
                                    <InputText v-else
                                        :modelValue="modelValue.return_signature_name"
                                        @update:modelValue="updateValue('return_signature_name', $event)"                     
                                        :placeholder="$t('repair.return.name', {pre: $t('cm.input')})"
                                        :class="[{ 'p-invalid' : v$['return_date'].$invalid }]"
                                    />
                                </FormField>                        
                            </div>
                            <div class="col-12">
                                <FormField row-column
                                    :label="$t('repair.sign_date')" 
                                    :label-class="[`fw-bold ${isCompleted ? 'required' : ''}`]"
                                    path="return_signature_date"
                                    :vee-validate="v$"
                                >
                                    <span class="text-disabled" v-if="isView">{{ !!modelValue.return_signature_date ? moment(modelValue.return_signature_date).format("DD/MM/YYYY HH:mm") : "-" }}</span>
                                    <Calendar v-else
                                        :modelValue="modelValue.return_signature_date"
                                        @update:modelValue="updateValue('return_signature_date', $event)"
                                        date-format="dd/mm/yy" 
                                        :placeholder="$t('repair.sign_date', {pre: $t('cm.choose')})"
                                        :disabled="isView"
                                        :class="[{ 'p-invalid' : v$['return_signature_date'].$invalid }]"
                                        show-icon
                                        hour-format="24"
                                        show-time
                                    />
                                </FormField>                       
                            </div>
                        </div>
                        <!-- #endregion -->

                        <!-- #region Receive Sign -->
                        <div class="col-12 col-lg-6">
                            <div class="col-12">
                                <FormField row-column
                                    :label="$t('repair.return.receive_sign')" 
                                    :label-class="[`fw-bold ${isCompleted ? 'required' : ''}`]"
                                    path="return_receive_signature"
                                    :vee-validate="v$"
                                > 
                                    <MySignatureField 
                                        @on:save="(sign:any) => updateValue('return_receive_signature', sign)" 
                                        :signature="modelValue?.return_receive_signature || ''"
                                        :view="isView"
                                        :class-name="v$['return_receive_signature'].$invalid ? 'p-invalid' : ''"
                                    />
                                </FormField>                        
                            </div>
                            <div class="col-12">
                                <FormField row-column 
                                    :label="$t('repair.return.receive_name')" 
                                    :label-class="[`fw-bold ${isCompleted ? 'required' : ''}`]"
                                    path="return_receive_signature_name"
                                    :vee-validate="v$"
                                >
                                    <span class="text-disabled" v-if="isView">{{ modelValue.return_receive_signature_name || "-" }}</span>
                                    <InputText v-else
                                        :modelValue="modelValue.return_receive_signature_name"
                                        @update:modelValue="updateValue('return_receive_signature_name', $event)"                     
                                        :placeholder="$t('repair.return.receive_name', {pre: $t('cm.input')})"
                                        :class="[{ 'p-invalid' : v$['return_receive_signature_name'].$invalid }]"
                                    />
                                </FormField>                        
                            </div>
                            <div class="col-12">
                                <FormField row-column
                                    :label="$t('repair.sign_date')" 
                                    :label-class="[`fw-bold ${isCompleted ? 'required' : ''}`]"
                                    path="return_receive_signature_date"
                                    :vee-validate="v$"
                                >
                                    <span class="text-disabled" v-if="isView">{{ !!modelValue.return_receive_signature_date ? moment(modelValue.return_receive_signature_date).format("DD/MM/YYYY HH:mm") : "-" }}</span>                                    
                                    <Calendar v-else
                                        :modelValue="modelValue.return_receive_signature_date"
                                        @update:modelValue="updateValue('return_receive_signature_date', $event)"
                                        date-format="dd/mm/yy" 
                                        :placeholder="$t('repair.sign_date', {pre: $t('cm.choose')})"
                                        :disabled="isView"
                                        :class="[{ 'p-invalid' : v$['return_receive_signature_date'].$invalid }]"
                                        show-icon
                                        hour-format="24"
                                        show-time
                                    />
                                </FormField>                       
                            </div>
                        </div> 
                        <!-- #endregion -->
                    </div>
                </div>
            </template>
            <template v-else>
                <div class="col-12 col-lg-12 bg-inside px-0">
                    <div class="row mx-0">
                        <div class="col-12 col-lg-6">
                            <FormField :label="$t('repair.return_date')" row-column
                                    :label-class="[`fw-bold ${isCompleted ? 'required' : ''}`]"
                                    path="return_date"
                                    :vee-validate="v$"
                                >                             
                                <span class="text-disabled" v-if="isView">{{ !!modelValue.return_date ? moment(modelValue.return_date).format("DD/MM/YYYY HH:mm") : "-" }}</span>    
                                <Calendar v-else
                                    :modelValue="modelValue.return_date"
                                    @update:modelValue="updateValue('return_date', $event)"
                                    date-format="dd/mm/yy" 
                                    :placeholder="$t('repair.return_date', {pre: $t('cm.choose')})"
                                    :disabled="isView"
                                    :class="[{ 'p-invalid' : v$['return_date'].$invalid }]"
                                    show-icon
                                    hour-format="24"
                                    show-time
                                />
                            </FormField>
                        </div>
                    </div>
                    <div class="row mx-0">
                        <!-- #region Receive info -->
                        <div class="col-12 col-lg-6">
                            <FormField :label="$t('repair.received_name')" :label-class="['fw-bold']"  > 
                                <InputText 
                                    :value="`${userValue.first_name} ${userValue.last_name}`"                    
                                    :placeholder="$t('repair.received_name', {pre: $t('cm.input')})"
                                    disabled
                                />
                            </FormField>
                        </div>
                        <div class="col-12 col-lg-6">
                            <FormField :label="$t('repair.received_department')" :label-class="['fw-bold']"  >
                                <InputText  
                                    :value="`${userValue.department_name}`"                    
                                    :placeholder="$t('repair.received_department', {pre: $t('cm.input')})"
                                    disabled
                                />
                            </FormField>
                        </div>
                        <div class="col-12 col-lg-12">
                            <FormField :label="$t('repair.return_remark')" :label-class="['fw-bold']"  >
                                <div class="text-description text-pre" style="min-height: 103px; line-height: 1.454;" v-html="modelValue.repair_remark || '-'" v-if="isView"></div>
                                <Textarea class="w-100" v-else
                                    :modelValue="modelValue.return_remark"
                                    @update:modelValue="updateValue('return_remark', $event)"              
                                    :placeholder="$t('repair.return_remark', {pre: $t('cm.input')})"
                                    :rows="3" 
                                /> 
                            </FormField>
                        </div>
                        <!-- #endregion -->
                    </div>
                </div>
            </template>
        </transition>        
    </div> 
</template>

<script setup lang="ts">
import FormField from "@/components/content/FormField.vue";
import { dateTimeNoSeconds, removeExtension, snakeCaseToCapitalCase, toastMsg } from "@/utils";
import { computed, inject, onBeforeMount, onMounted, PropType, ref } from "vue"; 
import { useDataOptionService } from "@/services/data-options.service";
import { useVendorService } from "@/services/vendor.service";
import { FileUploadImageResItem, Option } from "@/services/model/common.model";
import useVuelidate, { ValidationArgs } from "@vuelidate/core";
import { helpers, required, requiredIf } from "@vuelidate/validators";
import { AssetRepairWorkOrderFilesRes, RepairWorkOrderRecordReq, RepairWorkOrderRes, SIGNOPTIONDATA } from "@/services/model/repair.model";
import { DELIVERYBY, REPAIR_LOCATION } from "@/services/model/repair.model";
import { useNotification } from "@/stores/notification.store";
import { useRepairAssetService } from "@/services/repair.service";
import { useUserService } from "@/services/user.service";
import { FileItem } from "@/components/content/interface";
import MyFileUpload from "@/components/content/MyFileUpload.vue";
import moment from "moment";
import FormRepairAccessory from "./FormRepairAccessory.vue";
import { Users } from "@/services/model/user.model";
import MySignatureField from "@/components/content/MySignatureField.vue";
import DataTable, { DataTableCellEditCompleteEvent } from "primevue/datatable";
import { email } from "@vuelidate/validators";


const startLoading = inject<() => void>("startLoading");
const stopLoading = inject<() => void>("stopLoading");

const DATEFORMAT = "dd/mm/yy"; 

const toast = toastMsg();
const notification = useNotification(); 
const repairService = useRepairAssetService();
const dataOptionService = useDataOptionService();
const userService = useUserService(); 
const isModalVisible = ref<boolean>(false);

const props = defineProps({
  modelValue: { type: Object as PropType<RepairWorkOrderRecordReq>, required: true },
  info: { type: Object as PropType<RepairWorkOrderRes>, required: true },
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
const quotationFilesRef = ref<typeof MyFileUpload | null>(null);
const userValue = ref<Users>({}); 
const formValue = ref<RepairWorkOrderRecordReq>({});
 

const repairDeliveryByOptions = ref<Option[]>([]);

const ptUploadTb = {
    table: { style: 'min-width: 50rem' },
    column: {
        bodycell: ({ state }) => ({
            class: [{ 'pt-0 pb-0': state['d_editing'] }]
        })
    }
};

const isManualSign = computed<boolean>( () => props.modelValue.delivery_online_sign === 'n');
const isDeliveryOnlineSign = computed<boolean>( () => props.modelValue.delivery_online_sign === 'y');

const isCompleted = computed<boolean>( () => { 
    return !!props.modelValue.closed_date && props.modelValue.repair_location === REPAIR_LOCATION.External && props.mode === 'record'
});

const isCompletedOnline = computed<boolean>( () => { 
    return !!isCompleted.value && props.modelValue.delivery_online_sign === 'y'
});

const isCompletedManual = computed<boolean>( () => {
    return !!isCompleted.value && props.modelValue.delivery_online_sign === 'n'
});


const deliveryByLogisticArgent = computed<boolean>( () => { 
    const { delivery_by } = props.modelValue;
    // console.log( props.modelValue );
    return delivery_by?.toLowerCase() === DELIVERYBY.LogisticAgent;
});

// const role = ref({  
//     // delivery_by_detail: { required: requiredIf(deliveryByLogisticArgent) }, 
//     delivery_date: { required: requiredIf( isCompleted )},
//     delivery_by: { required: requiredIf( isCompleted )},
//     delivery_contact_name: { required: requiredIf( isCompleted )},
//     delivery_contact_tel: { required: requiredIf( isCompleted )},
//     delivery_online_sign: { required: requiredIf( isCompleted )},

//     delivery_deliver_signature: { required: requiredIf( isCompletedOnline )},
//     delivery_deliver_signature_name: { required: requiredIf( isCompletedOnline )},
//     delivery_deliver_signature_date: { required: requiredIf( isCompletedOnline )},

//     delivery_customer_signature: { required: requiredIf( isCompletedOnline )},
//     delivery_customer_signature_name: { required: requiredIf( isCompletedOnline )},
//     delivery_customer_signature_date: { required: requiredIf( isCompletedOnline )},

//     return_date: { required: requiredIf( isCompleted )},
//     return_receive_signature: { required: requiredIf( isCompletedOnline )},
//     return_receive_signature_name: { required: requiredIf( isCompletedOnline )},
//     return_receive_signature_date: { required: requiredIf( isCompletedOnline )},

//     return_signature: { required: requiredIf( isCompletedOnline )},
//     return_signature_name: { required: requiredIf( isCompletedOnline )},
//     return_signature_date: { required: requiredIf( isCompletedOnline )},
//     delivery_files: {
//         // required: requiredIf( isCompletedManual ),
//         valid: helpers.withMessage(
//             "The value is required",
//             (value: any, vm: any) => {
//                 // if( !value ) return true;
//                 // console.log( value, vm )
//                 return !( isManualSign.value && value?.length < 1 && isCompleted.value )
//             }
//         ),
//     }, 
//     // accessories: {
//     // valid: helpers.withMessage(
//     //     "The value is required",
//     //     (value: any, vm: any) => {
//     //         // if( !value ) return true;
//     //         // console.log( value, vm )
//     //         return !(isManualSign.value && value?.length < 1)
//     //     }
//     //     ),
//     // }, 
// });

const formRules = computed<ValidationArgs>(() => {
    //   return role;
    const rules: any = {
        delivery_date: {
            valid: helpers.withMessage(
                "[Delivery date] should be greater than to [Repair date].",
                (value: any, vm: any) => {
                    if (!value || !vm.delivery_date) return true;
                    const cpFormat = "YYYY/MM/DD HH:mm"; 
                    return new Date( moment(value).format(cpFormat) ) > new Date(moment(vm.repair_date).format(cpFormat));
                }
            ),            
        },
        delivery_by: {},
        delivery_contact_name: {},
        delivery_contact_tel: {},
        delivery_contact_email: { email: helpers.withMessage('Please enter a valid email address.', email) },
        delivery_online_sign: {},
        delivery_deliver_signature: {},
        delivery_deliver_signature_name: {},
        delivery_deliver_signature_date: {},
        delivery_customer_signature: {},
        delivery_customer_signature_name: {},
        delivery_customer_signature_date: {},
        return_date: {
            valid: helpers.withMessage(
                "[Return date] should be greater than to [Delivery date].",
                (value: any, vm: any) => {
                    const cpFormat = "YYYY/MM/DD HH:mm";
                    if (!value || !vm.delivery_date) return true;
                    return new Date( moment(value).format(cpFormat) ) > new Date(moment(vm.delivery_date).format(cpFormat));
                }
            ),
        },
        return_receive_signature: {},
        return_receive_signature_name: {},
        return_receive_signature_date: {},
        return_signature: {},
        return_signature_name: {},
        return_signature_date: {},
        delivery_files: {
            valid: helpers.withMessage(
                "The value is required",
                (value: any, vm: any) => {
                    return !(isManualSign.value && value?.length < 1 && isCompleted.value);
                }
            ),
        },
    };

    if (isCompleted.value) {
        rules.delivery_date.required = required;
        rules.delivery_by.required = required;
        rules.delivery_contact_name.required = required;
        rules.delivery_contact_tel.required = required;
        rules.delivery_online_sign.required = required;
        rules.return_date.required = required;
    }

    if (isCompletedOnline.value) {
        rules.delivery_deliver_signature.required = required;
        rules.delivery_deliver_signature_name.required = required;
        rules.delivery_deliver_signature_date.required = required;
        rules.delivery_customer_signature.required = required;
        rules.delivery_customer_signature_name.required = required;
        rules.delivery_customer_signature_date.required = required;
        rules.return_receive_signature.required = required;
        rules.return_receive_signature_name.required = required;
        rules.return_receive_signature_date.required = required;
        rules.return_signature.required = required;
        rules.return_signature_name.required = required;
        rules.return_signature_date.required = required;
    }
    return rules;
});

const v$ = useVuelidate(formRules, formValue, { $autoDirty: true, $lazy: true, $scope: false });


defineExpose({
  update,
  getValue,
});

onBeforeMount(() => {
  if (props.modelValue && (props.modelValue.delivery_files || []).length > 0) {
    const files = (props.modelValue.delivery_files || []).map( (m:AssetRepairWorkOrderFilesRes) => ({ 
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

        await onload();

        props.modelValue.delivery_date = !!props.modelValue.delivery_date 
            ? new Date( moment( props.modelValue.delivery_date ).format("YYYY/MM/DD HH:mm") ) 
            : null;

        props.modelValue.delivery_deliver_signature_date  = !!props.modelValue.delivery_deliver_signature_date 
            ? new Date( moment( props.modelValue.delivery_deliver_signature_date ).format("YYYY/MM/DD HH:mm") ) 
            : null;

        props.modelValue.delivery_customer_signature_date = !!props.modelValue.delivery_customer_signature_date 
            ? new Date( moment( props.modelValue.delivery_customer_signature_date ).format("YYYY/MM/DD HH:mm") ) 
            : null;

        props.modelValue.return_date = !!props.modelValue.return_date 
            ? new Date( moment( props.modelValue.return_date ).format("YYYY/MM/DD HH:mm") ) 
            : null;

        props.modelValue.return_signature_date  = !!props.modelValue.return_signature_date 
            ? new Date( moment( props.modelValue.return_signature_date ).format("YYYY/MM/DD HH:mm") ) 
            : null;

        props.modelValue.return_receive_signature_date = !!props.modelValue.return_receive_signature_date 
            ? new Date( moment( props.modelValue.return_receive_signature_date ).format("YYYY/MM/DD HH:mm") ) 
            : null;

        props.modelValue.delivery_by = props.modelValue.delivery_by || DELIVERYBY.Vendor;
        props.modelValue.delivery_online_sign = props.modelValue.delivery_online_sign || 'y';

        formValue.value = {...props.modelValue };
    } catch (e) {}
});

async function onload() { 
    const [
        repairDeliveryByOptionsRes,
        userValueRes, 
    ] = await Promise.all([ 
        dataOptionService.getRepairDeliveryBy(),   
        userService.getUser(), 
    ]);

    repairDeliveryByOptions.value = repairDeliveryByOptionsRes.data.data;
    userValue.value = userValueRes.data.data;
}

function update(data: RepairWorkOrderRecordReq) {
    formValue.value = data;
}

async function getValue() {
    try { 
        const valid = await v$.value.$validate();
        if (!valid) {
            const [ err ] = v$.value.$errors || [];
            setTimeout(() => {
                const fcs = document.getElementById(`form-field-${err.$property}`); 
                if(!!fcs){
                    const elementPosition = fcs.getBoundingClientRect().top;
                    window.scrollTo({ top: elementPosition + window.scrollY - 90, behavior: "smooth" });
                }
            }, 200);

            console.log("Form validation failed", v$.value.$errors);
            return;
        } 

        const files = quotationFilesRef.value?.getFiles() as FileItem[];
        
        const fileResult = files.flatMap( (m:FileItem) => {
            const { result:{file_result} } = m; 
            return ( file_result || [] ).flatMap( (m:FileUploadImageResItem) => ({ file_uuid: m?.uuid, file_desc_name: m?.file_name }));
        }); 

        const payload = { 
            uuid: formValue.value.uuid,  
            delivery_files: fileResult,
            accessories: formValue.value.accessories,

            delivery_contact_name: formValue.value.delivery_contact_name,
            delivery_contact_tel: formValue.value.delivery_contact_tel,
            delivery_contact_email: formValue.value.delivery_contact_email,

            delivery_by: formValue.value.delivery_by,
            delivery_by_detail: formValue.value.delivery_by_detail,
            delivery_online_sign: formValue.value.delivery_online_sign,
            delivery_deliver_signature: isDeliveryOnlineSign.value ? formValue.value.delivery_deliver_signature : null,
            delivery_deliver_signature_name: isDeliveryOnlineSign.value ? formValue.value.delivery_deliver_signature_name : null,
            delivery_deliver_signature_date: isDeliveryOnlineSign.value ?dateTimeNoSeconds(formValue.value.delivery_deliver_signature_date) : null,
            delivery_customer_signature: isDeliveryOnlineSign.value ? formValue.value.delivery_customer_signature : null,
            delivery_customer_signature_name: isDeliveryOnlineSign.value ?formValue.value.delivery_customer_signature_name : null,
            delivery_customer_signature_date: isDeliveryOnlineSign.value ? dateTimeNoSeconds(formValue.value.delivery_customer_signature_date) : null,

            return_receive_email: userValue.value.username,

            return_remark: formValue.value.return_remark,
            return_signature: isDeliveryOnlineSign.value ? formValue.value.return_signature : null,
            return_signature_name: isDeliveryOnlineSign.value ? formValue.value.return_signature_name : null,
            return_signature_date: isDeliveryOnlineSign.value ? dateTimeNoSeconds(formValue.value.return_signature_date) : null,
            return_receive_signature: isDeliveryOnlineSign.value ? formValue.value.return_receive_signature : null,
            return_receive_signature_name: isDeliveryOnlineSign.value ? formValue.value.return_receive_signature_name : null,
            return_receive_signature_date: isDeliveryOnlineSign.value ? dateTimeNoSeconds(formValue.value.return_receive_signature_date) : null,
            return_date: dateTimeNoSeconds(formValue.value.return_date),
            delivery_date: dateTimeNoSeconds(formValue.value.delivery_date),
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
     
const onCellEditDocumentFile = (event:DataTableCellEditCompleteEvent) => {
    
    const { data, newValue, field, index } = event; 
    // console.log(event)

    switch (field || "") { 
        case 'file_desc_name':
            // console.log(newValue, newValue.trim().length)
            // if (!!newValue) data.result.file_result[0][field] = newValue;
            // else event.preventDefault();
            // data[field] = newValue;
            event?.originalEvent.preventDefault();
        break; 
        default: 
            // console.log(newValue, newValue.trim().length)
            if (newValue.trim().length > 0) data.result.file_result[0][field] = newValue;
            else event?.originalEvent.preventDefault();
        break; 
    }

    // const file = quotationFilesRef.value?.getFiles();
    // const newFile = file[index] as any; 
    // newFile.result.file_result[0][field] = data[field];
    // // console.log( index, newFile );
    // quotationFilesRef.value?.update(index, newFile); 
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

    updateValue("delivery_files", fileResult);
}

function downloadPDF(){
    startLoading?.();
    try {
        // console.log( startLoading );
        const payload = {
            delivery_date: formValue.value.delivery_date,
            vendor_name: formValue.value.repair_vendor_name,
            vendor_contact_name: formValue.value.delivery_contact_name,
            vendor_address: formValue.value.vendor_addr,
            asset_id: props.info.asset_id,
            code: props.info.code,
            work_order_no: props.info.work_order_no,
            asset_name: props.info.asset_name,
            brand_name_en: props.info.brand_name_en,
            model_name: props.info.model_name,
            serial_no: props.info.serial_no,
            symptom: props.info.symptom,
            return_date: formValue.value.return_date,
            accessories: formValue.value.accessories,
            hospital_name: props.info.hospital_name,
            category_name_en: props.info.category_name_en,
            component_name: props.info.component_name,
            component_detail: props.info.component_detail,
            //addition for online sign
            user_fullname: isDeliveryOnlineSign.value ? (userValue.value.first_name + " " + userValue.value.last_name).trim() : null,
            department_name: isDeliveryOnlineSign.value ? userValue.value.department_name : null,
            delivery_deliver_signature: isDeliveryOnlineSign.value ? formValue.value.delivery_deliver_signature : null,
            delivery_deliver_signature_name: isDeliveryOnlineSign.value ? formValue.value.delivery_deliver_signature_name : null,
            delivery_deliver_signature_date: isDeliveryOnlineSign.value ? dateTimeNoSeconds(formValue.value.delivery_deliver_signature_date) : null,
            delivery_customer_signature: isDeliveryOnlineSign.value ? formValue.value.delivery_customer_signature : null,
            delivery_customer_signature_name: isDeliveryOnlineSign.value ? formValue.value.delivery_customer_signature_name : null,
            delivery_customer_signature_date: isDeliveryOnlineSign.value ? dateTimeNoSeconds(formValue.value.delivery_customer_signature_date) : null,
            return_remark: formValue.value.return_remark,
            return_signature: isDeliveryOnlineSign.value ? formValue.value.return_signature : null,
            return_signature_name: isDeliveryOnlineSign.value ? formValue.value.return_signature_name : null,
            return_signature_date: isDeliveryOnlineSign.value ? dateTimeNoSeconds(formValue.value.return_signature_date) : null,
            return_receive_signature: isDeliveryOnlineSign.value ? formValue.value.return_receive_signature : null,
            return_receive_signature_name: isDeliveryOnlineSign.value ? formValue.value.return_receive_signature_name : null,
            return_receive_signature_date: isDeliveryOnlineSign.value ? dateTimeNoSeconds(formValue.value.return_receive_signature_date) : null,
        }
        void repairService.downloadDeliveryRepairForm({...payload})
            .then(() => stopLoading?.())
            .catch((e) => {
                toast.error("Error request download.")
                stopLoading?.();
            });
    } finally {
        
    }


}

</script>

<style lang="scss" >
    
    #delivery-tb-files {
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

<style scoped>
/* Slide Left / Right */
.slide-enter-active, .slide-leave-active {
  transition: transform 0.3s ease-in-out, opacity 0.3s ease-in-out;
}

/* ออกจากจอทางซ้าย */
.slide-enter-from {
  transform: translateX(-100%);
  opacity: 0;
}

/* ออกจากจอทางขวา */
.slide-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

/* เมื่อแสดง */
.slide-enter-to, .slide-leave-from {
  transform: translateX(0);
  opacity: 1;
}
</style>  