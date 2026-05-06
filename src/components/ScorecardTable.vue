<script>
export default {
  name: "ScorecardTable",
  props: {
    scores: { type: Array, required: true },
    isLoggedIn: { type: Boolean, default: false },
  },
  emits: ["delete-score", "edit-score"],
  methods: {
    requestEdit(i) {
      this.$emit("edit-score", i);
    },
    requestDelete(i) {
      this.$emit("delete-score", i);
    },
  },
};
</script>

<template>
  <div class="card p-3">
    <h5 class="fw-bold wallpoet-regular">My Scorecards</h5>

    <div class="table-responsive">
      <table class="table table-bordered mt-3">
        <thead class="text-center">
          <tr>
            <th style="width: 16%;">Course</th>
            <th style="width: 8%;">Holes</th>
            <th style="width: 10%;">Score</th>
            <th style="width: 8%;">Par</th>
            <th style="width: 12%;">Rating</th>
            <th style="width: 12%;">Slope</th>
            <th style="width: 18%;">Date</th>
            <th class="text-center text-nowrap" style="width: 1%;">Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="!scores || scores.length === 0">
            <td colspan="8" class="text-center text-muted">
              {{ isLoggedIn ? 'No scores recorded yet.' : 'Log in to see your data.' }}
            </td>
          </tr>

          <tr v-for="(score, index) in scores" :key="index">
            <td class="fw-semibold text-start">{{ score.course }}</td>
            <td class="fw-semibold text-start">{{ score.holes }}</td>
            <td class="fw-semibold text-start">{{ score.total }}</td>
            <td class="fw-semibold text-start">
              {{ score.par ?? '—' }}
            </td>
            <td class="fw-semibold text-start">
              {{ score.rating ?? '—' }}
            </td>
            <td class="fw-semibold text-start">
              {{ score.slope ?? '—' }}
            </td>
            <td class="fw-semibold text-start">
              {{ score.date || '—' }}
            </td>
  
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



