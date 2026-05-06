<script>
export default {
  name: "EditScoreModal",
  props: {
    show: { type: Boolean, default: false },
    score: {
      type: Object,
      default: () => ({
        course: "",
        holes: 18,
        total: null,
        par: null,
        rating: null,
        slope: null,
        date: "",
      }),
    },
  },
  emits: ["close", "save"],
  data() {
    return {
      draft: {
        course: "",
        holes: 18,
        total: null,
        par: null,
        rating: null,
        slope: null,
        date: "",
      },
    };
  },
  watch: {
    show(val) {
      if (val) {
        this.draft = { ...this.score };
        if (!this.draft.date) this.draft.date = "";
      }
    },
    score: {
      deep: true,
      handler(n) {
        this.draft = { ...n };
        if (!this.draft.date) this.draft.date = "";
      },
    },
  },
  methods: {
    save() {
      if (!this.draft.course || !this.draft.total || !this.draft.par) return;

      this.$emit("save", {
        course: this.draft.course.trim(),
        holes: Number(this.draft.holes),
        total: Number(this.draft.total),
        par:
          this.draft.par !== null && this.draft.par !== ""
            ? Number(this.draft.par)
            : null,
        rating:
          this.draft.rating !== null && this.draft.rating !== ""
            ? Number(this.draft.rating)
            : null,
        slope:
          this.draft.slope !== null && this.draft.slope !== ""
            ? Number(this.draft.slope)
            : null,
        date: this.draft.date || null,
      });
    },
  },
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
            <h5 class="modal-title">Edit Round</h5>
            <button type="button" class="btn-close" @click="$emit('close')"></button>
          </div>

          <div class="modal-body bg-light shadow-md p-3">
        
            <div class="mb-2">
              <label class="form-label fw-semibold">Course</label>
              <input class="form-control" v-model="draft.course" />
            </div>

            <div class="mb-2">
              <label class="form-label fw-semibold">Holes</label>
              <select class="form-select" v-model.number="draft.holes">
                <option :value="9">9</option>
                <option :value="18">18</option>
              </select>
            </div>

            <div class="mb-2">
              <label class="form-label fw-semibold">Total Score</label>
              <input
                class="form-control"
                type="number"
                min="1"
                v-model.number="draft.total"
              />
            </div>

            <div class="mb-2">
              <label class="form-label fw-semibold">Par</label>
              <input
                class="form-control"
                type="number"
                min="1"
                v-model.number="draft.par"
              />
            </div>

            <div class="mb-2">
              <label class="form-label fw-semibold">Course Rating</label>
              <input
                class="form-control"
                type="number"
                step="0.1"
                min="1"
                v-model="draft.rating"
              />
            </div>

            <div class="mb-2">
              <label class="form-label fw-semibold">Course Slope</label>
              <input
                class="form-control"
                type="number"
                min="55"
                max="155"
                v-model="draft.slope"
              />
            </div>

            <div class="mb-2">
              <label class="form-label fw-semibold">Date</label>
              <input
                class="form-control"
                type="date"
                v-model="draft.date"
              />
            </div>
          </div>

          <div class="modal-footer bg-secondary p-3">
            <button type="button" class="btn btn-secondary" @click="$emit('close')">
              Cancel
            </button>
            <button type="button" class="btn btn-primary" @click="save">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

