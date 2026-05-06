<script>
export default {
  name: "InstructionsModal",
  props: {
    show: { type: Boolean, required: true },
    title: { type: String, default: "Instructions" },
    items: { type: Array, default: () => [] },
    bulletIcon: { type: String, default: "bi bi-dot" },
  },
  emits: ["close"],
};
</script>

<template>
  <div
    v-if="show"
    class="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-dark bg-opacity-50"
    style="z-index: 1050;"
  >
    <div class="modal-dialog">
      <div class="p-3 rounded bg-primary">
        <div class="modal-content rounded shadow-md bg-primary">
          <div class="modal-header bg-secondary text-dark p-3">
            <h5 class="modal-title fw-bold">{{ title }}</h5>
            <button type="button" class="btn-close" @click="$emit('close')"></button>
          </div>

          <div class="modal-body bg-light shadow-md p-3 text-start">
            
            <ul v-if="items.length" class="list-group">
              <li
                v-for="(line, i) in items"
                :key="i"
                class="list-group-item instructions-bgc border-light"
              >
                <p class="fw-bold mb-0">
                  <i :class="bulletIcon"></i>{{ line }}
                </p>
              </li>
            </ul>

            <slot v-else />
          </div>

          <div class="modal-footer bg-secondary p-3">
            <button type="button" class="btn btn-primary fw-bold" @click="$emit('close')">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
