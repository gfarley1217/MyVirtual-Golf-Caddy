<script>
export default {
  name: "LoginRequiredToast",
  props: {
    show: { type: Boolean, default: false },
    message: {
      type: String,
      default: "Please log in to save and view your data.",
    },
  },
  emits: ["close"],
};
</script>

<template>
  <div
    v-if="show"
    class="position-fixed bottom-0 end-0 p-3"
    style="z-index: 1100;"
  >
    <div class="rounded shadow-lg bg-primary">
      <div class="d-flex justify-content-between align-items-center bg-secondary text-dark px-3 py-2 rounded-top">
        <strong class="me-auto">Login Required</strong>
        <button type="button" class="btn-close" @click="$emit('close')"></button>
      </div>
      <div class="bg-light text-dark px-3 py-3 rounded-bottom">
        <p class="mb-0 fw-semibold">
          {{ message }}
        </p>
      </div>
    </div>
  </div>
</template>
