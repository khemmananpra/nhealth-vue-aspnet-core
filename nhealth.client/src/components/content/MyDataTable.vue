<template>
  <div class="my-data-table d-flex flex-column gap-3 w-100">
    <template v-if="useCustomEmptySlot && dataListWrapper.length === 0 && $slots.custom_empty">
      <slot name="custom_empty" />
    </template>
    <template v-else>
      <slot name="header" />

      <DataTable
        ref="dataTableRef"
        v-model:value="dataListWrapper"
        :data-key="props.dataKey"
        :edit-mode="props.editMode"
        :meta-key-selection="false"
        :loading="loading"
        :selection-mode="props?.selectionMode || 'single'"
        :removable-sort="removableSort"
        :rowClass="rowClass"
        :rowStyle="rowStyle"
        responsive-layout="scroll"
        scrollable
        scrollHeight="400px"
        v-model:selection="rowSelected"
        striped-rows
        @row-select="onRowSelect"
        @row-unselect="onRowUnSelect"
        @sort="onSortColumn"
      >
        <template #empty> {{ $t("general.no.record") }} </template>
        <template #header v-if="!hiddenHeader">
          <div class="d-flex align-items-center justify-content-between">
            <div class="d-inline-flex align-items-center gap-3">
              <slot name="header-left">
                <div class="fs-5">{{ title || $t("general.master.data_list") }}</div>
              </slot>
            </div>
            <div class="d-inline-flex align-items-center gap-3">
              <slot name="header-right" />

              <Button
                icon="pi pi-file-excel"
                severity="secondary"
                outlined
                size="small"
                :label="$t('general.download_report')"
                @click.prevent="emit('on:export')"
                v-if="!hiddenExportButton && !hiddenAllButton"
              />
              <Button
                icon="pi pi-plus"
                size="small"
                :label="$t('general.add')"
                @click.prevent="emit('on:add')"
                v-if="!hiddenAddButton && !hiddenAllButton"
              />
            </div>
          </div>
        </template>
        <template #loading>
          <div class="d-flex justify-content-center align-items-center">
            <span>
              <i class="pi pi-spin pi-spinner" style="font-size: 2rem"></i>
            </span>
          </div>
        </template>
        <Column
          v-if="!(hiddenEditButton && hiddenViewButton && hiddenDeleteButton) && !hiddenAllButton && !hiddenActionButton"
          :header="$t('general.action')"
          class="text-center align-top"
          style="width: 172px"
        >
          <template #body="{ data }">
            <div class="d-inline-flex gap-2 justify-content-center align-items-center" style="width: 156px">
              <Button v-if="!hiddenViewButton" size="small" icon="pi pi-eye" outlined severity="secondary" @click="emit('on:view', data)" />
              <Button v-if="!hiddenEditButton" size="small" icon="pi pi-pencil" outlined severity="success" @click="emit('on:edit', data)" />
              <Button v-if="!hiddenDeleteButton" size="small" icon="pi pi-trash" outlined severity="danger" @click="emit('on:delete', data)" />
            </div>
          </template>
        </Column>
        <Column :header="$t('general.no')" v-if="showRowNumber">
          <template #body="{ index }">
            {{ pagination.page_index * pagination.page_size + index + 1 }}
          </template>
        </Column>
        <Column headerStyle="width: 3rem" v-if="showCheckbox && props.selectionMode !== 'single'" :frozen="columnCheckBoxFrozen">
          <template #header>
            <TriStateCheckbox v-model="rowSelectedAll" @update:model-value="onChangeSelectAll" binary />
          </template>
          <template #body="{ data, index }">
            <Checkbox
              v-model="data.selected"
              binary
              :input-id="`${index}_${data[props.dataKey]}_${data.selected}`"
              @input="() => onChangeSelect(!!data.selected, data[props.dataKey])"
              :disabled="!!data.select_disabled"
            />
          </template>
        </Column>

        <ColumnGroup type="header" v-if="showHeaderGroup">
          <slot name="my-column-header" />
        </ColumnGroup>

        <slot />

        <ColumnGroup type="footer" v-if="showFooterGroup">
          <slot name="my-column-foot" />
        </ColumnGroup>
        <template #footer v-if="hiddenFooter">
          <slot name="my-footer" />
        </template>
      </DataTable>
      <div
        ref="paginationRef"
        class="d-flex"
        :class="{ 'justify-content-end': !paginationOnMobile, 'justify-content-center': paginationOnMobile }"
        v-if="showPagination && hidePaging"
      >
        <Paginator
          v-model:rows="pagination.page_size"
          :first="paginationFirst"
          :totalRecords="pagination.total_records"
          :rowsPerPageOptions="rangPaging"
          :page-link-size="paginationOnMobile ? 2 : 5"
          :template="paginationOnMobile ? 'FirstPageLink PrevPageLink PageLinks  NextPageLink LastPageLink' : customPaging"
          currentPageReportTemplate="Showing {first} to {last} of {totalRecords}"
          @page="onChangePage"
        ></Paginator>
      </div>
    </template>
  </div>
</template>

<script lang="ts" setup>
import { ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { useDevice } from "@/stores/device.store";
import { useNotification } from "@/stores/notification.store";
import DataTable, { DataTableRowSelectEvent, DataTableRowUnselectEvent, DataTableSortEvent } from "primevue/datatable";
import type { PageState } from "primevue/paginator";
import { ComponentPublicInstance, computed, nextTick, onBeforeMount, onBeforeUnmount, onMounted, PropType, ref } from "vue";

const props = defineProps({
  initialPagination: { type: Object, required: false },
  defaultPageSize: { type: Number, default: 10 },
  remote: { type: Boolean, default: true },
  dataKey: { type: String, default: "uuid" },
  editMode: { type: String as PropType<"cell" | "row">, default: "" },
  selectionMode: { type: String as PropType<"single" | "multiple" | null>, default: "single" },

  showCheckbox: { type: Boolean, default: false },
  initialRowSelected: { type: Array as PropType<string[]>, default: [] },
  // function
  searchFunction: { type: Function as PropType<<T>(criteria: any) => Promise<ServerResponse<any> | ServerPaginationRes<T>>>, required: false },
  // button
  hiddenAllButton: { type: Boolean, default: false },
  hiddenAddButton: { type: Boolean, default: false },
  hiddenEditButton: { type: Boolean, default: false },
  hiddenViewButton: { type: Boolean, default: false },
  hiddenDeleteButton: { type: Boolean, default: false },
  hiddenActionButton: { type: Boolean, default: false },
  hiddenExportButton: { type: Boolean, default: true },
  initialSearch: { type: Boolean, default: true },
  // slot
  hiddenHeader: { type: Boolean, default: false },
  hiddenFooter: { type: Boolean, default: false },
  useCustomEmptySlot: { type: Boolean, default: false },
  showHeaderGroup: { type: Boolean, default: false },
  showFooterGroup: { type: Boolean, default: false },
  showRowNumber: { type: Boolean, default: false },

  //paging
  hidePaging: { type: Boolean, default: true },
  rangPaging: { type: Array as PropType<number[]>, default: [10, 20, 50] },
  customPaging: { type: String, default: "CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown" },
  // check box
  columnCheckBoxFrozen: { type: Boolean, default: false },
  removableSort: { type: Boolean, default: true },
  rowClass: { type: Function as PropType<(data: any) => string | object | undefined>, default: undefined },
  rowStyle: { type: Function as PropType<(data: any) => object | undefined>, default: undefined },
  title: { type: String, required: false },
});

const emit = defineEmits<{
  (e: "on:add"): void | Promise<void>;
  (e: "on:view", row: any): void | Promise<void>;
  (e: "on:edit", row: any): void | Promise<void>;
  (e: "on:delete", row: any): void | Promise<void>;
  (e: "on:select-change", dayKey: any[]): void | Promise<void>;
  (e: "on:export"): void | Promise<void>;
  (e: "on:select", row: any): void | Promise<void>;
  (e: "on:paging", row: any): void | Promise<void>;
}>();

defineExpose({
  search,
  clear,
  getSelectedRowId,
  isSelectedRowAll,
});

onBeforeMount(() => {
  if (props.initialPagination) {
    const paging = props.initialPagination;
    if (typeof paging.page_index === "number") {
      pagination.value.page_index = paging.page_index - 1;
    }
    if (typeof paging.page_size === "number") {
      pagination.value.page_size = paging.page_size;
    }
  }
});

onMounted(async () => {
  if (props.initialSearch && props.remote) {
    if (props.initialPagination) {
      await search(
        {
          page_index: props.initialPagination.page_index,
          page_size: props.initialPagination.page_size,
        },
        true
      );
    } else {
      await search();
    }

    updateRowSelectedAll();
  }

  onScreenResize();
  window.addEventListener("resize", onScreenResize);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", onScreenResize);
});

const device = useDevice();
const notification = useNotification();

const showPagination = ref<boolean>(true);
const usePaging = ref(true);
const dataTableRef = ref<any>(null);
const loading = ref(false);
const dataList = ref<any[]>([]);
const pagination = ref({
  page_size: props.defaultPageSize,
  page_index: 0,
  total_records: 0,
  sort_by: "",
});
const rowSelected = ref<any | any[] | null>(null);
const idSelected = ref<string[]>(props.initialRowSelected);
const rowSelectedAll = ref<boolean | null>(null);
const paginationRef = ref<HTMLElement | null>(null);
const paginationOnMobile = ref<boolean>(false);
const paginationFirst = ref<number>(0);
const dataListWrapper = computed<any[]>(() => {
  let ret: any[];
  if (usePaging.value) {
    ret = dataList.value;
  } else {
    const start = pagination.value.page_index * pagination.value.page_size;
    const end = start + pagination.value.page_size;
    ret = dataList.value.slice(start, end);
  }

  if (props.selectionMode !== "single") {
    rowSelected.value = [];
    if (rowSelected.value === true) {
      for (const item of ret) {
        item.selected = true;
        rowSelected.value.push(item);
      }
    } else {
      for (const item of ret) {
        const id = item[props.dataKey];
        if (idSelected.value.includes(id)) {
          rowSelected.value.push(item);
          item.selected = true;
        } else {
          item.selected = false;
        }
      }
    }
  }

  return ret;
});

function onScreenResize() {
  paginationOnMobile.value = device.isElementMobileSize(paginationRef.value);
}

async function onChangePage(event: PageState) {
  pagination.value.page_index = event.page;
  pagination.value.page_size = event.rows;

  if (usePaging.value) {
    await search();
  }
  emit("on:paging", event);
}

async function onSortColumn(event: DataTableSortEvent) {
  let order = event.sortOrder === 1 ? "asc" : "desc";
  pagination.value.sort_by = `${event.sortField}${order}`;

  await search();
}
async function search(paging?: { page_index: number; page_size?: number }, reset: boolean = true) {
  loading.value = true;
  rowSelected.value = null;
  try {
    let resetData = false;
    if (paging) {
      pagination.value.page_index = paging.page_index;

      if (paging.page_size) {
        pagination.value.page_size = paging.page_size;
      }

      resetData = true;
      showPagination.value = false;

      void nextTick(() => {
        showPagination.value = true;
        paginationFirst.value = pagination.value.page_index * pagination.value.page_size;
      });
    }

    if (resetData && reset) {
      idSelected.value = [];
      rowSelectedAll.value = null;
      dataTableRef.value!.d_sortOrder = 0;
      dataTableRef.value!.d_sortField = "";
    }
    // console.log(dataTableRef.value);
    // console.log(dataTableRef.value?.$props);
    const criteria = {
      page_size: pagination.value.page_size,
      page_index: pagination.value.page_index + 1,
      sort_by: pagination.value.sort_by,
    };

    //debugger;
    const response: ServerResponse<any> | ServerPaginationRes<any> = await props.searchFunction!(criteria);
    if (Object.hasOwn(response, "page_index") && Object.hasOwn(response, "page_size")) {
      const { total_row, page_index, page_size, data } = response as ServerPaginationRes<any>;

      usePaging.value = true;
      pagination.value.total_records = total_row;
      pagination.value.page_index = page_index - 1;
      pagination.value.page_size = page_size;
      dataList.value = data;

      // apply selected all
      if (rowSelectedAll.value === true && props.selectionMode !== "single") {
        data
          .filter((d) => !d.select_disabled)
          .forEach((item) => {
            //for (const item of data) {
            //console.log(item);
            const id = item[props.dataKey];
            appendIdSelected(id);
          });
      }

      // research when pagination over totalRecords
      // const maxRows = (pagination.value.page_index+1)*pagination.value.page_size;
      // if (pagination.value.total_records > maxRows) {
      //   void search({ page_index: 0 })
      // }
    } else {
      usePaging.value = false;
      dataList.value = response.data;
      pagination.value.total_records = response.data.length;
    }
  } catch (err) {
    notification.error({ error: err });
  }

  loading.value = false;
}

// event row select

function appendIdSelected(id: string) {
  if (idSelected.value.indexOf(id) == -1) {
    idSelected.value.push(id);
  }
}

function removeIdSelected(id: string) {
  const index = idSelected.value.indexOf(id);
  if (index > -1) {
    idSelected.value.splice(index, 1);
  }

  rowSelectedAll.value = idSelected.value.length == 0 ? null : false;
}

function getSelectedRowId(): string[] {
  return idSelected.value;
}

function isSelectedRowAll(): boolean {
  return rowSelectedAll.value === true;
}

// custom multi select

function onChangeSelectAll(value: boolean | null) {
  if (value === true) {
    dataList.value
      .filter((d) => !d.select_disabled)
      .forEach((item) => {
        const id = item[props.dataKey];
        appendIdSelected(id);
      });
  } else if (value === false) {
    // ignored
  } else {
    idSelected.value = [];
  }
}

function onChangeSelect(checked: boolean, id: any) {
  if (checked) {
    appendIdSelected(id);
  } else {
    removeIdSelected(id);
  }

  updateRowSelectedAll();
}

function updateRowSelectedAll() {
  let total = 0;
  if (usePaging.value) {
    total = pagination.value.total_records;
    rowSelectedAll.value = idSelected.value.length >= pagination.value.total_records;
  } else {
    total = dataList.value.length;
  }

  if (total > 0 && idSelected.value.length >= total) {
    rowSelectedAll.value = true;
  } else if (total > 0 && idSelected.value.length > 0) {
    rowSelectedAll.value = false;
  } else {
    rowSelectedAll.value = null;
  }
}

// default event datatable

function onRowSelect(event: DataTableRowSelectEvent) {
  if (event.type === "row" && !props.showCheckbox) {
    //
    const id = event.data[props.dataKey];
    idSelected.value = [id];
  } else if (event.type === "checkbox") {
    const id = event.data[props.dataKey];
    appendIdSelected(id);
  }

  updateRowSelectedAll();

  emit("on:select", event);
}

function onRowUnSelect(event: DataTableRowUnselectEvent) {
  rowSelectedAll.value = false;
  const id = event.data[props.dataKey];
  removeIdSelected(id);
}

async function clear() {
  idSelected.value = [];
  rowSelectedAll.value = null;
  dataTableRef.value!.d_sortOrder = 0;
  dataTableRef.value!.d_sortField = "";
  usePaging.value = false;
  dataList.value = [];
  pagination.value.total_records = [].length;
}
</script>

<style lang="scss">
.my-data-table .p-paginator {
  flex-wrap: nowrap;
  padding-right: 0;

  .p-dropdown {
    width: 80px;
  }
}
</style>
