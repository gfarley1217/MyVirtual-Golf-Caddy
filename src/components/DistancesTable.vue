<script>
export default {
  name: "DistancesTable",
  props: {
    clubs: { type: Array, required: true },
  },
  emits: ["delete-club", "edit-club"],
  methods: {
    requestEdit(index) {
      this.$emit("edit-club", index);
    },
    requestDelete(index) {
      this.$emit("delete-club", index);
    },
  },
};
</script>

<template>
  <div class="card p-3">
    <h5 class="fw-bold wallpoet-regular">My Club Distances</h5>
    <div class="table-responsive">
      <table class="table table-bordered mt-3">
        <thead class="text-center">
          <tr>
            <th style="width: 30%;">Club</th>
            <th style="width: 30%;">Yardage</th>
            <th style="width: 30%;">Confidence</th>

            <th class="text-center text-nowrap" style="width: 1%;">Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="!clubs || clubs.length === 0">
            <td colspan="4" class="text-center text-muted">
              No distances recorded yet.
            </td>
          </tr>

          <tr v-for="(club, index) in clubs" :key="index">
            <td class="fw-semibold text-start">{{ club.name }}</td>
            <td class="fw-semibold text-start">{{ club.yardage }}</td>
            <td class="fw-semibold text-start">{{ club.confidence }}</td>

            <td class="text-end text-nowrap">
              <div class="d-inline-flex justify-content-end align-items-center gap-1">
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  title="Edit"
                  @click.prevent="requestEdit(index)"
                >
                  <i class="bi bi-pencil"></i>
                </button>
                <button
                  type="button"
                  class="btn btn-danger btn-sm opacity-75"
                  title="Delete"
                  @click.prevent="requestDelete(index)"
                >
                  <i class="bi bi-trash"></i>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>




