<script>
export default {
  name: "EditDistancesModal",
  props: {
    show: { type: Boolean, default: false },
    club: { type: Object, default: () => ({ name: "", yardage: "", confidence: "" }) },
  },
  emits: ["close", "save"],
  data() {
    return {
      draft: { id: null, name: "", yardage: "", confidence: "" },

      confidenceOptions: [
        "1 - Low Confidence in Club",
        "2 - Somewhat Confident in Club",
        "3 - Fair Confidence in Club",
        "4 - High Confidence in Club",
        "5 - Extreme Confidence in Club"
      ]
    };
  },
  watch: {
    show(val) {
      if (val) this.draft = { ...this.club };
    },
    club: {
      deep: true,
      handler(n) {
        this.draft = { ...n };
      }
    }
  },
  methods: {
    save() {
      const selected = this.confidenceOptions.find(opt =>
        opt.startsWith(this.draft.confidence.toString())
      );

      const updated = {
        ...this.draft,
        confidence: selected || this.draft.confidence
      };

      this.$emit("save", updated);
    }
  }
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
            <h5 class="modal-title">Edit Club Distance</h5>
            <button type="button" class="btn-close" @click="$emit('close')"></button>
          </div>

          <div class="modal-body bg-light shadow-md p-3">
            <div class="mb-2">
              <label class="form-label fw-semibold">Club</label>
              <input class="form-control" v-model="draft.name" />
            </div>

            <div class="mb-2">
              <label class="form-label fw-semibold">Yardage</label>
              <input type="number" class="form-control" v-model="draft.yardage" />
            </div>

            <div class="mb-2">
              <label class="form-label fw-semibold">Confidence</label>
              <select class="form-select" v-model="draft.confidence">
                <option v-for="option in confidenceOptions" :value="option">
                  {{ option }}
                </option>
              </select>
            </div>
          </div>

          <div class="modal-footer bg-secondary p-3">
            <button class="btn btn-secondary" @click="$emit('close')">Cancel</button>
            <button class="btn btn-primary" @click="save">Save</button>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

