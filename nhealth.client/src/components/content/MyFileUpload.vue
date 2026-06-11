<template>
  <template v-if="props.previewMode">
    <div class="d-flex gap-2">
      <template v-for="(file, fileIndex) in files" :key="fileIndex">
        <component :is="previewImage(file)" />
      </template>
    </div>
  </template>
  <template v-else>
    <div class="custom-file-upload" :class="{ 'file-upload-incell': props.useInCell, ...className  }">
      <FileUpload
        v-if="visible"
        ref="fileUploadRef"
        :mode="props.mode"
        :multiple="props.multiple"
        :disabled="props.disabled"
        :max-file-size="props.maxFileSize"
        :accept="accept"
        :file-limit="props.maxFileLimit"
        invalidFileTypeMessage="Invalid file type"
        invalidFileSizeMessage="Invalid file size, file size should be smaller than {1}."
        custom-upload
        @select="onSelect"
      >
        <template #header="{ chooseCallback }">
          <template v-if="props.useInCell && props.fileType === 'image'">
            <template v-if="viewOnly">
              <div class="d-flex justify-content-center align-items-center w-100 bg-white text-white">
                <span>view only</span>
              </div>
            </template>
            <template v-else>
              <div
                class="d-flex justify-content-center align-items-center w-100 bg-white"
                style="font-size: 14px; height: 25px; cursor: pointer"
                @click="chooseCallback()"
              >
                <span style="font-size: 14px">{{ $t("general.choose") }}</span>
              </div>
            </template>
          </template>
          <template v-else>
            <div class="d-flex justify-content-between p-2">
              <div class="d-inline-flex align-items-center gap-2">
                <template v-if="viewOnly || disabled">
                  <span style="font-size: 12px; color:#b5b5b9; font-weight: 400;" class="m-0 fw-bolds">View Attach file</span>
                </template>
                <template v-else>
                  <Button
                    @click="chooseCallback()"
                    icon="pi pi-plus"
                    :label="$t('general.choose')"
                    severity="secondary"
                    size="small"
                    outlined
                    :disabled="viewOnly || disabled" 
                  ></Button>
                </template>


                <slot name="header-left" />
              </div>
              <div class="d-inline-flex align-items-center gap-2">
                <slot name="header-right" />
              </div>
            </div>
          </template>
        </template>

        <!-- Content -->
        <template #content="{ messages, removeFileCallback, files: componentFiles }">
          <template v-if="props.useInCell && props.fileType === 'image'">
            <div class="d-flex gap-1">
              <template v-for="(file, fileIndex) in files" :key="fileIndex">
                <div class="position-relative hidden">
                  <div>
                    <component :is="previewImage(file)" />
                  </div>
                  <div
                    v-if="!viewOnly"
                    class="position-absolute d-flex justify-content-center align-items-center"
                    style="
                      right: -5px;
                      top: -5px;
                      border-radius: 50%;
                      font-size: 12px;
                      width: 20px;
                      height: 20px;
                      cursor: pointer;
                      background-color: #ef4444;
                    "
                  >
                    <span class="pi pi-times" @click="beforeRemoveFile(fileIndex, file, componentFiles, removeFileCallback)"></span>
                  </div>
                </div>
              </template>
            </div>
          </template>
          <template v-else>
            <div class="row" v-if="!disabled">
              <div class="col p-3">
                <div class="d-flex flex-column justify-content-center align-items-center gap-1" style="color: #bdbdbd">
                  <span class="pi pi-cloud-upload" style="font-size: 48px"></span>
                  <span class="fw-bold">Drag and drop files here.</span>

                  <div class="d-flex flex-column pt-1 gap-1">
                    <slot name="message">
                      <span class="text-danger" style="font-size: 0.8em">* Maximum upload size {{ formatSize(props.maxFileSize) }}. per item.</span>

                      <!-- image -->
                      <template v-if="props.fileType === 'image'">
                        <span class="text-danger" style="font-size: 0.8em">* JPG, PNG, WebP, GIF</span>
                        <span class="text-danger" style="font-size: 0.8em">* Image Size 640*640 px (Recommend 1000 px)</span>
                      </template>

                      <!-- excel -->
                      <template v-else-if="props.fileType === 'excel'">
                        <span class="text-danger" style="font-size: 0.8em">* Support file xlsx only</span>
                      </template>

                      <!-- asset service prepair -->
                      <template v-else-if="props.fileType === 'prepair'">
                        <span class="text-danger" style="font-size: 0.8em">* Only JPG, PNG, WebP, GIF , MP4, AVI, MOV with max size of 3MB.</span>
                      </template>
                    </slot>
                  </div>
                </div>
              </div>
            </div>

            <!-- result files -->
            <div class="row" v-if="files.length > 0">
              <div class="col">
                <div class="container pb-2">
                  <slot name="customContent" :file="componentFiles" :files="files" :remove="beforeRemoveFile" :removeCall="removeFileCallback" :preview="previewImage">
                    <DataTable :value="files" responsive-layout="scroll" scrollable scrollHeight="400px" class="p-datatable-small" id="myupload-files">
                      <Column header="#">
                        <template #body="{ index }">
                          {{ index + 1 }}
                        </template>
                      </Column>
                      <Column header="Image/File" v-if="props.fileType === 'image'">
                        <template #body="{ data }">
                          <component :is="previewImage(data)" />
                        </template>
                      </Column>
                      <Column header="File Name">
                        <template #body="{ data }">
                          {{ data.original_file?.name }}
                        </template>
                      </Column>
                      <Column header="Status">
                        <template #body="{ data }">
                          {{ capitalize(data.result?.status) }}
                        </template>
                      </Column>
                      <Column header="Detail" v-if="props.fileType === 'excel'">
                        <template #body="{ data }">
                          <template v-if="data.result?.status === 'error'">
                            <span style="cursor: pointer" @click="showError(data)">Show</span>
                          </template>
                        </template>
                      </Column> 
                      <Column v-if="props.setDefaultMode">
                        <template #body="{ index, data }">
                          <template v-if="!!data?.result?.file_result">
                            <div class="d-flex fs-2" v-if="data?.result?.file_result[0]?.def_image === 'y' || files.length === 1">
                              <Tag class="fw-bold text-center" style="background-color: rgb(10 195 145); color: rgb(217 255 232); line-height: 1.1rem;" >
                                {{ $t('cm.default') }}
                              </Tag> 
                            </div>
                            <div class="d-flex fs-2" v-else>
                              <Button v-if="!viewOnly" :label="$t('cm.setDefaultImage')" link class="px-0 p-btn--link" @click="SetDefault(data, index, files, componentFiles)"></Button> 
                            </div>
                          </template>
                        </template>
                      </Column>                      
                      <Column v-if="!viewOnly">
                        <template #body="{ index, data }">
                          <div class="d-flex w-100 justify-content-start align-items-center gap-2">
                            <slot name="buttonDownload" :files="data" />
                            <Button
                              v-if="(data.result?.status === 'success' || data.result?.status === 'error') && !disabled"
                              icon="pi pi-times"
                              rounded
                              outlined
                              severity="danger"
                              size="small"
                              style="width: 30px !important; height: 30px !important"
                              class="px-0"
                              @click="beforeRemoveFile(index, data, componentFiles, removeFileCallback)"
                            />
                          </div>
                        </template>
                      </Column>
                      <template #empty>
                          <div class="col-12 d-flex justify-content-center">
                              <span class="text-empty">File upload empty.</span>
                          </div>
                      </template>
                    </DataTable>
                  </slot>
                </div>
              </div>
            </div>
            <div class="row" v-if="files.length < 1 && disabled">
              <div class="col-12 d-flex justify-content-center">
                <span class="fw-bold fst-italic">File upload empty.</span>
              </div>
            </div>
          </template>
        </template>
      </FileUpload>
    </div>
  </template>

  <!-- modal error -->
  <Dialog v-model:visible="modalVisible" header="Error List" modal content-style="min-width: 550px;min-height: 500px">
    <template #default>
      <slot name="modal-content" :data="modalValue">
        <div class="container container-fluid">
          <div class="row" v-if="!!modalValue?.error_list && modalValue.error_list.length > 0">
            <DataTable :value="modalValue?.error_list" responsive-layout="scroll" scroll-height="500px" selection-mode="single">
              <Column header="#">
                <template #body="{ index }">
                  {{ index + 1 }}
                </template>
              </Column>
              <Column header="cell" field="cell" />
              <Column header="Detail" field="detail" />
            </DataTable>
          </div>
        </div>
      </slot>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import { FileItem } from "@/components/content/interface";
import { FileUploadImageRes, FileUploadImageResItem, FileUploadRes } from "@/services/model/common.model";
import Button from "primevue/button";
import FileUpload, { FileUploadSelectEvent } from "primevue/fileupload";
import Image from "primevue/image";
import { capitalize, computed, h, onBeforeMount, onMounted, PropType, ref, VNodeChild } from "vue";
import { toastMsg } from "@/utils";
import { useNotification } from "@/stores/notification.store";
const notification = useNotification()
const IMAGE_EXTENSIONS = ["jpeg", "jpg", "png", "gif", "bmp", "tiff", "webp", "svg", "heif", "heic"];
const toast = toastMsg();
const props = defineProps({
  fileType: { type: String as PropType<"excel" | "image" | "prepair">, required: true },
  mode: { type: String as PropType<"basic" | "advanced">, default: "advanced" },
  viewOnly: { type: Boolean, default: false },
  multiple: { type: Boolean, default: true },
  disabled: { type: Boolean, default: false },
  visible: { type: Boolean, default: true },
  maxFileSize: { type: Number, default: 1048576 * 3 },
  maxFileLimit: { type: Number, default: 99 },
  useInCell: { type: Boolean, default: false },
  initialFiles: { type: Array as PropType<FileItem[]>, required: undefined },
  uploadFunction: { type: Function as PropType<(file: File, index?: number) => Promise<any>>, required: false },
  downloadFunction: { type: Function as PropType<(id: string) => Promise<any>>, required: false },
  previewMode: { type: Boolean, default: false },
  imageWidth: { type: Number, default: 50 },
  setDefaultMode: { type: Boolean, default: false },
  acceptFiles: { type: String, required: false },
  isConfirmRemove: { type: Boolean, default: false },
  className: { type: Object, default: "" },
});

const emits = defineEmits<{
  (e: "on:fileUpdate", files: FileItem[]): void;
  (e: "on:deleted", files: FileItem): void;
  (e: "on:select", row: any): void | Promise<void>;
  (e: "on:error", event: any): void | Promise<void>;
}>();

defineExpose({
  getFiles,
  beforeRemoveFile,
  // setFiles,
  add,
  reset,
  update,
});

onBeforeMount(() => {
  if (props.initialFiles && props.initialFiles.length > 0) {
    files.value = props.initialFiles;
  }
}); 

const fileUploadRef = ref<any>(null);
const files = ref<FileItem[]>([]);
const modalValue = ref<FileItem | null>(null);
const modalVisible = ref(false);

const accept = computed(() => {
  if (!!props.acceptFiles) return props.acceptFiles;

  if (props.fileType === "excel") {
    return ".xlsx";
  } else if (props.fileType === "image") {
    return ".jpg,.gif,.png,.webp,.jpeg";
  } else {
    return "*/*";
  }
});

function getFiles(): FileItem[] {
  return files.value;
}

// function setFiles(f:FileItem[]) {
//   if (f && f.length > 0) {
//     files.value = f.slice(0, props.maxFileLimit);
//   }
// }

function add(f:FileItem) { 
  files.value.push(f); 
}

function update(index:number, f:FileItem) { 
  files.value[index] = f; 
}

function reset() {
  files.value = [];
  this.$refs.fileUploadRef.clear();
  this.$refs.fileUploadRef.uploadedFileCount = 0;
}

const formatSize = (bytes) => {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

// Callback to invoke when files are selected.
async function onSelect(event: FileUploadSelectEvent) {
  const selectFiles = event.files as File[]; 
  for (const file of selectFiles) {
    const index = files.value.findIndex((item) => item?.original_file?.name === file.name);
    if (index == -1 && files.value.length <= (props.maxFileLimit - 1) ) {
      files.value.push({
        original_file: file,
        result: {
          status: "pending",
        },
      });
    }
  }
  if( selectFiles.length > (props.maxFileLimit) ) toast.warning( "File upload exceeds maximum file limit." );
  fileUploadRef.value.files = event.files.slice(0, props.maxFileLimit);
  onError();
  onUploader(); 
}

function onUploader() {
  for (const index in files.value) {
    const file = files.value[index];
    if (file.result.status === "pending") {
      file.result.status = "processing";
 
      props.uploadFunction!(file.original_file!, Number(index)).then((res) => {
          Object.assign(file.result, res);
          // keep errors
          if (props.fileType === "excel") {
            const result: FileUploadRes = res;
            if (Array.isArray(result.file_result) && result.file_result.length > 0) {
              const fileResult = result.file_result[0];
              if (Array.isArray(fileResult.excel_fail) && fileResult.excel_fail.length > 0) {
                file.error_list = fileResult?.excel_fail || [];
                // console.log( fileResult.excel_fail );
                for (let errorList of fileResult.excel_fail) {
                  for (let error of errorList) {
                    file.error_list?.push(error);
                  }
                }
              }
            }

            if (file.error_list && file.error_list.length > 0) {
              file.result.status = "error";
            } else {
              file.result.status = "success";
            }
          } else if (props.fileType === "image") {
            const result: FileUploadImageRes = res;
            if (Array.isArray(result.file_result) && result.file_result.length > 0) {
              const fileResult = result.file_result[0];
              if (fileResult.result) {
                file.result.status = "success";
              } else {
                file.result.status = "error";
                file.error_list = [fileResult.detail];
              }
            }
            // @ts-ignore
            URL.revokeObjectURL(file.original_file.objectURL);
            // @ts-ignore
            file.original_file.objectURL = undefined;
          }

          emits("on:fileUpdate", files.value);
      }).catch((err) => {
          // if (import.meta.env.DEV) {
          //   console.log(err);
          // }

          file.result.status = "error";

          emits("on:fileUpdate", files.value);
        });
    }
  }
}

async function beforeRemoveFile(fileIndex: number, file: FileItem, componentFiles: File[], removeFileCallback: Function) {  
  // console.log( files.value[fileIndex] );
  if( props.isConfirmRemove ) {
    const result = await notification.deleteConfirm("Are you sure for delete file");
    if( !result.isConfirmed ) return;
    console.log( result );
    emits("on:deleted", files.value[fileIndex]);
    removeFileCallback(fileIndex);
    files.value.splice(fileIndex, 1); 
    emits("on:fileUpdate", files.value);

  } else {
    emits("on:deleted", files.value[fileIndex]);
    removeFileCallback(fileIndex);
    files.value.splice(fileIndex, 1); 
    emits("on:fileUpdate", files.value);    
  }

}

function previewImage(file: FileItem): VNodeChild {
  if (file.result) {
    if (file.result.status === "processing") {
      return h(
        "div",
        {
          class: "d-flex justify-content-center align-items-center",
          style: `width: ${props.imageWidth}px`,
        },
        h("i", { class: "pi pi-spin pi-spinner" })
      );
    }
    // console.log(file, IMAGE_EXTENSIONS.some( s => file.original_file?.name.includes( s )) )
    if (file.original_file && file.original_file['objectURL'] && IMAGE_EXTENSIONS.some( s => file.original_file?.name.toLowerCase().includes( s ))) {
      return h(Image, {
        src: file.original_file['objectURL'],
        preview: true,
        width: props.imageWidth,
        alt: file.original_file.name,
      });
    }

    if (file.original_file && file.original_file['objectURL'] && !IMAGE_EXTENSIONS.some( s => file.original_file?.name.toLowerCase().includes( s ))) {
      return h("i", { class: "pi pi-file" });
    }

    if (file.result.status !== "error" && Object.hasOwn(file.result, "file_result") && Array.isArray(file.result.file_result)) {
      const fileResults = file.result.file_result as FileUploadImageResItem[];

      if (fileResults.length > 0) {
        const fileResult = fileResults[0];
        if (fileResult.uuid) {
          file.result.status = "processing";

          props.downloadFunction!(fileResult.uuid).then( (res) => {
            // @ts-ignore
            file.original_file = file.original_file || {};

            // @ts-ignore
            if (!file.original_file.name) {
              // @ts-ignore
              file.original_file.name = fileResult?.file_name || "default";
            }

            // @ts-ignore
            file.original_file.objectURL = res;

            file.result.status = "success";
          })
          .catch((err) => {
            if (import.meta['env'].DEV) {
              console.error(err);
            }
            file.result.status = "error";
          });

          return h("div", { class: "", style: `height: 100px;width: 60px` }, h("i", { class: "pi pi-spin pi-spinner" }));
        }
      }
    }
  }

  return h("img", { src: "/assets/no-image.jpg", style: `width: ${props.imageWidth}px` });
}

// error modal

function showError(data: FileItem) {
  console.log( data );
  modalValue.value = data;
  modalVisible.value = true;
}

function SetDefault(data: FileItem, fileIndex: number, file: FileItem[], componentFiles: File[]) {
  // for (let fs of files.value) {
  //   fs['result']['file_result'][0]['def_image'] = null;
  // }
  // data.result.file_result[0].def_image = "y";
  const { result:{ file_result:[f] }} = data;
  file = file.map( (mf, id) => {
    const [newValue] = mf.result.file_result;
    mf.result.file_result = [{...newValue, def_image: ( id === fileIndex ) ? 'y' : null}]
    return mf;
  });
  emits("on:fileUpdate", files.value);
  emits("on:select", files.value);
}

function onError(){  
  if(fileUploadRef.value.messages?.length > 0 ) { 
    fileUploadRef.value.messages.forEach( (mes:any) => {
      toast.error(mes);
    })
    emits("on:error", fileUploadRef.value);
  }
} 

</script>

<style lang="scss">
.custom-file-upload{
  border-radius: 6px;
}
.custom-file-upload.file-upload-incell {
  .p-fileupload {
    box-shadow: none !important;
  }

  .p-fileupload-buttonbar {
    border: 1px solid #ececec !important;
  }

  .p-fileupload-content {
    border: 1px solid #ececec;
    background-color: #fff;
  }
}
#myupload-files {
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
</style>
<style lang="scss" scoped>
:deep(.p-btn--link) {
  border: none;
  background-color: transparent;
  box-shadow: none !important;
  font-size: clamp(10px, 0.68vw, 0.8rem) !important;
  color: var(--primary-color);
  text-decoration: underline;
}
</style>