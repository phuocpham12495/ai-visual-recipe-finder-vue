<script setup>
import { ref } from "vue";
import { UploadCloud, Image as ImageIcon } from "lucide-vue-next";

const props = defineProps({
  preview: { type: String, default: "" },
  isLoading: { type: Boolean, default: false },
});

const emit = defineEmits(["file-select", "upload"]);
const fileInputRef = ref(null);
const isDragActive = ref(false);

const validateAndSelect = (file) => {
  const validTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
  if (!validTypes.includes(file.type)) {
    window.alert("Invalid file type. Please select a JPG, PNG, or WEBP image.");
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    window.alert("File is too large. Please select an image under 5MB.");
    return;
  }
  emit("file-select", file);
};

const onFileChange = (event) => {
  if (event.target.files && event.target.files.length > 0) {
    validateAndSelect(event.target.files[0]);
  }
};

const onDrop = (event) => {
  event.preventDefault();
  isDragActive.value = false;
  if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
    validateAndSelect(event.dataTransfer.files[0]);
  }
};
</script>

<template>
  <div class="card" style="max-width: 600px; margin: 0 auto">
    <div
      class="upload-container"
      :class="{ 'drag-active': isDragActive }"
      @dragover.prevent="isDragActive = true"
      @dragleave.prevent="isDragActive = false"
      @drop="onDrop"
      @click="!props.isLoading && fileInputRef?.click()"
    >
      <input
        ref="fileInputRef"
        type="file"
        style="display: none"
        accept="image/jpeg, image/png, image/webp"
        :disabled="props.isLoading"
        @change="onFileChange"
      />

      <div v-if="props.preview">
        <img :src="props.preview" alt="Preview" class="preview-image" />
        <p style="color: var(--text-light); font-size: 0.9rem">
          Click or drag a new image to replace
        </p>
      </div>
      <div v-else>
        <UploadCloud :size="64" class="upload-icon" />
        <h3 style="margin-bottom: 0.5rem">Drag & drop your image here</h3>
        <p style="color: var(--text-light); margin-bottom: 1.5rem">
          Or click to browse files (JPG, PNG, WEBP)
        </p>
      </div>
    </div>

    <div style="display: flex; justify-content: center; margin-top: 1.5rem">
      <button
        class="btn"
        :disabled="!props.preview || props.isLoading"
        style="width: 100%; max-width: 300px"
        @click="emit('upload')"
      >
        <template v-if="props.isLoading">
          <span class="loader-spinner"></span> Processing...
        </template>
        <template v-else>
          <ImageIcon :size="20" /> Identify Ingredients
        </template>
      </button>
    </div>
  </div>
</template>
