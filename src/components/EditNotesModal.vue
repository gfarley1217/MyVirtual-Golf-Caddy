<script>
export default {
  name: "EditNotesModal",
  props: { show: Boolean, note: Object },
  emits: ["close", "save"],
  data() {
    return { draft: { course: "", notes: "" } };
  },
  watch: {
    note: {
      immediate: true,
      handler(n) {
        this.draft = n ? { ...n } : { course: "", notes: "" };
      }
    }
  },
  methods: {
    save() { this.$emit("save", { ...this.draft }); }
  }
};
</script>

<template>
  <div v-if="show"
       class="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-dark bg-opacity-50"
       style="z-index: 1050;">
    <div class="modal-dialog">
      <div class="p-3 rounded bg-primary">
        <div class="modal-content rounded shadow-md bg-primary">
          <div class="modal-header bg-secondary text-dark p-3">
            <h5 class="modal-title">Edit Note</h5>
            <button type="button" class="btn-close" @click="$emit('close')"></button>
          </div>
          <div class="modal-body bg-light shadow-md p-3">
            <div class="mb-3">
              <label class="form-label fw-bold">Course</label>
              <input class="form-control" v-model="draft.course" />
            </div>
            <div class="mb-3">
              <label class="form-label fw-bold">Notes</label>
              <textarea class="form-control" v-model="draft.notes" rows="5"></textarea>
            </div>
          </div>
          <div class="modal-footer bg-secondary p-3">
            <button type="button" class="btn btn-secondary" @click="$emit('close')">Cancel</button>
            <button type="button" class="btn btn-primary" @click="save">Save</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
