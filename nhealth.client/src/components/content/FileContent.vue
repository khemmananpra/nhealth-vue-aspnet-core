<template>
  <div class="p-fileupload-file border p-3 rounded-3">
    <template v-if="type === 'img'">
      <img
        v-if="file"
        role="presentation"
        class="p-fileupload-file-thumbnail"
        alt="name"
        :src="file"
        :height="previewHeight"
      />
    </template>
    <template v-if="type === 'pdf'">
      <i class="pi pi-file-pdf text-danger" style="font-size: 2rem"></i>
    </template>
    <div class="p-fileupload-file-details ms-3">
      <Badge v-if="badgeValue" :value="badgeValue" class="p-fileupload-file-badge ms-2" :severity="badgeSeverity" />
      <!-- <div class="p-fileupload-file-name">{{ file.name }}</div> -->
    </div>
    <div class="p-fileupload-file-actions">
      <Button
        icon="pi pi-times"
        @click="$emit('remove', index)"
        class="p-fileupload-file-remove p-button-rounded p-button-sm p-button-danger p-button-outlined"
      ></Button>
    </div>
  </div>
</template>

<script>
import { httpService } from "@/services";
import { dynamicOriginUrl } from "@/services/httpServices";

export default {
  emits: ["remove"],
  name: "file-content",
  props: {
    fileID: { type: Number, default: 0 },
    type: { type: String, default: "img" },
    // files: {
    //     type: Array,
    //     default: () => []
    // },
    fileField: { type: Object },
    badgeSeverity: {
      type: String,
      default: "warning",
    },
    badgeValue: {
      type: String,
      default: null,
    },
    previewHeight: {
      type: Number,
      default: 80,
    },
  },
  data() {
    return {
      file: null,
    };
  },
  async beforeMount() {
    await this.getImage();
  },
  methods: {
    async getImage() {
      if (this.fileField && this.type === "img") {
        // this.file = `${process.env.API_URL}/image/eco_sticker/${this.fileField.id}`;
        this.file = `${dynamicOriginUrl()}/image/eco_sticker/${this.fileField.id}`;
      }
      // if (this.fileID > 0) {
      //   this.file = await httpService.get(`image/eco_sticker/${this.fileID}`);
      //
      // }
    },
  },
};
</script>
