<template>
  <NHealthPage title="Invoices" :on-load="onLoad">
    <template #title-right>
      <div class="d-inline-flex gap-2">
        <Button type="button" label="Download PDF" outlined @click.prevent="onDownloadPdf" :disabled="true" />
        <Button type="button" label="Send Invoice" @click.prevent="onClickSendInvoice" :disabled="true" />
        <!-- uncomment when do select dataTableRef?.getSelectedRowId().length > 0 -->
      </div>
    </template>

    <div class="row">
      <div class="col">
        <NHealthTabs :tabs="tabs" default-selected-tab="all_invoices" @change:tab="onChangeTab" />
      </div>
    </div>

    <div class="row">
      <div class="col">
        <Card>
          <template #content>
            <div class="container-xl">
              <div class="row">
                <ToolBarSearch
                  @on:search="dataTableRef.search({ page_index: 0 })"
                  @on:clear="clear"
                  :search_value="criteriaValue"
                  :field="['order_id', 'sku_no', 'issue_period']"
                >
                  <div class="row mb-3">
                    <div class="col-12 col-md-4">
                      <div class="d-inline-flex align-items-center text-nowrap w-100 gap-3 pe-4 pe-md-0">
                        <div class="col-4">
                          <span>Order ID</span>
                        </div>
                        <div class="col-8">
                          <InputText v-model="criteriaValue.order_id" />
                        </div>
                      </div>
                    </div>
                    <div class="col-12 col-md-4">
                      <div class="d-inline-flex align-items-center text-nowrap w-100 gap-3 pe-4 pe-md-0">
                        <div class="col-4">
                          <span>SKU NO.</span>
                        </div>
                        <div class="col-8">
                          <InputText v-model="criteriaValue.sku_no" />
                        </div>
                      </div>
                    </div>
                    <div class="col-12 col-md-4">
                      <div class="d-inline-flex align-items-center text-nowrap w-100 gap-3 pe-4 pe-md-0">
                        <div class="col-4">
                          <span>Issue Period</span>
                        </div>
                        <div class="col-8">
                          <Dropdown
                            v-model="criteriaValue.issue_period"
                            :options="issuePeriodOption"
                            option-value="code"
                            option-label="name"
                            placeholder="All"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </ToolBarSearch>
              </div>
              <div class="row pt-4">
                <div class="col">
                  <MyDataTable
                    ref="dataTableRef"
                    :search-function="search"
                    hidden-edit-button
                    hidden-add-button
                    hidden-delete-button
                    hidden-view-button
                    hidden-header
                    use-custom-empty-slot
                    data-key="invoice_uuid"
                  >
                    <template #custom_empty>
                      <div class="d-flex flex-column gap-3 justify-content-center align-items-center">
                        <template v-if="criteriaValue.status">
                          <div class="row">
                            <div class="col-md-12 text-center mt-3">
                              <div>
                                <img class="mt-4 mb-4 text-secondary" src="/assets/no-invoice-result.png" alt="No results found" />
                                <template v-if="criteriaValue.status === 'paid'">
                                  <h1 class="fw-bold mb-4 text-secondary">No Paid invoice</h1>
                                </template>
                                <template v-if="criteriaValue.status === 'unpaid'">
                                  <h1 class="fw-bold mb-4 text-secondary">No unpaid invoice</h1>
                                </template>
                              </div>
                            </div>
                          </div>
                        </template>
                        <template v-else>
                          <no-results-found />
                        </template>
                      </div>
                    </template>

                    <Column header="Invoice ID" field="invoice_no"></Column>
                    <Column header="Issue Date" field="issue_date">
                      <template #body="{ data }">
                        <span v-dateFormat.date="data.issue_date"></span>
                      </template>
                    </Column>
                    <Column header="Due Date" field="due_date">
                      <template #body="{ data }">
                        <span v-dateFormat.date="data.due_date"></span>
                      </template>
                    </Column>
                    <Column header="Renter Name" field="hospital_name">
                      <template #body="{ data }">
                        <span class="text-primary fw-bold">{{ data.hospital_name }}</span>
                      </template>
                    </Column>
                    <Column header="OrderId" field="order_id">
                      <template #body="{ data }">
                        <span class="text-primary fw-bold">{{ data.order_id }}</span>
                      </template>
                    </Column>
                    <Column header="SKU NO." field="sku_no">
                      <template #body="{ data }">
                        <span class="text-primary fw-bold">{{ data.sku_no }}</span>
                      </template>
                    </Column>
                    <Column header="Amount" field="amount" class="text-end">
                      <template #body="{ data }">
                        <span class="fw-bold" v-format:currency="data.amount"></span>
                      </template>
                    </Column>
                    <Column header="Status" field="status">
                      <template #body="{ data }">
                        <div class="d-inline-flex gap-2">
                          <!-- invoice status -->
                          <template v-if="data.status === 'paid'">
                            <Tag class="fw-bold" style="background-color: #ebfef9; color: #008055">
                              {{ capitalize(data.status) }}
                            </Tag>
                          </template>
                          <template v-if="data.status === 'unpaid'">
                            <Tag
                              class="fw-bold"
                              :style="{
                                backgroundColor: data.notification_status === 'sent' ? '#D6EDFF' : '#DBDBDB',
                                color: data.notification_status === 'sent' ? '#004680' : '#000000',
                              }"
                            >
                              {{ capitalize(data.status) }}
                            </Tag>

                            <!-- notification status -->
                            <template v-if="data.notification_status === 'sent'">
                              <div class="text-primary">
                                <span class="material-symbols-outlined">mark_email_read</span>
                              </div>
                            </template>
                          </template>
                        </div>
                      </template>
                    </Column>
                  </MyDataTable>
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
  </NHealthPage>
</template>

<script setup lang="ts">
import MyDataTable from "@/components/content/MyDataTable.vue";
import NoResultsFound from "@/components/content/NoResultsFound.vue";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import NHealthTabs from "@/components/layout/NHealthTabs.vue";
import ToolBarSearch from "@/components/layout/ToolBarSearch.vue";
import { useCommonService } from "@/services/common.service";
import { useDataOptionService } from "@/services/data-options.service";
import { useInvoiceService } from "@/services/invoice.service";
import { Option } from "@/services/model/common.model";
import { GetListForLessorReq, SendInvoiceReq } from "@/services/model/invoice.model";
import { useNotification } from "@/stores/notification.store";
import { toastMsg } from "@/utils";
import { capitalize, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const toast = toastMsg();
const notification = useNotification();
const invoiceService = useInvoiceService();
const dataOptionService = useDataOptionService();
const commonService = useCommonService();

const orderId = ref(route.query.order_id as string) || null;
const dataTableRef = ref<MyDataTable | null>(null);
const tabs = ref([
  { key: "all_invoices", label: "All Invoices" },
  { key: "unpaid", label: "Unpaid" },
  { key: "paid", label: "Paid" },
]);
const issuePeriodOption = ref<Option[]>([]);
const criteriaValue = ref<GetListForLessorReq>({});
const selectedInvoice = ref<string[]>([]);

async function onLoad() {
  try {
    const issuePeriodRes = await dataOptionService.getIssuePeriod();
    issuePeriodOption.value = issuePeriodRes.data.data;
    criteriaValue.value.order_id = orderId.value;
  } catch (err) {
    notification.error({ error: err });
  }
}

function onChangeTab(key: string) {
  if (key === "all_invoices") {
    criteriaValue.value.status = undefined;
  } else {
    criteriaValue.value.status = key;
  }

  dataTableRef.value.search({ page_index: 0 });
}

async function search(criteria: any) {
  selectedInvoice.value = [];
  const response = await invoiceService.getRenterList({ ...criteria, ...criteriaValue.value });
  return response.data;
}

function clear() {
  criteriaValue.value.order_id = "";
  criteriaValue.value.sku_no = "";
  criteriaValue.value.issue_period = "";

  dataTableRef.value.search();

  if (orderId) {
    void router.push({ name: "renter-invoices" });
  }
}

async function onDownloadPdf() {
  try {
    const param: Record<string, any> = {
      uuids: dataTableRef.value.getSelectedRowId(),
    };
    await commonService.downloadFile(param);
    dataTableRef.value.search(undefined, true);
  } catch (err) {
    notification.error({ error: err });
  }
}

async function onClickSendInvoice() {
  try {
    const param: SendInvoiceReq = {
      ...criteriaValue.value,
      is_check_all: dataTableRef.value.isSelectedRowAll(),
      uuids: dataTableRef.value.getSelectedRowId(),
    };
    await invoiceService.sendRenterLessor(param);
    dataTableRef.value.search(undefined, true);
    toast.success("Send Invoice complete");
  } catch (err) {
    notification.error({ error: err });
  }
}
</script>
