<script>
export default {
  name: "DeleteScoreModal",
  props: { show: { type: Boolean, default: false } },
  emits: ["close", "confirm-delete"],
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
            <h5 class="modal-title">Confirm Delete</h5>
            <button type="button" class="btn-close" @click="$emit('close')"></button>
          </div>
          <div class="modal-body bg-light shadow-md p-3">
            <p>Are you sure you want to delete this round?</p>
          </div>
          <div class="modal-footer bg-secondary p-3">
            <button type="button" class="btn btn-secondary" @click="$emit('close')">Cancel</button>
            <button type="button" class="btn btn-danger" @click="$emit('confirm-delete')">Delete</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
