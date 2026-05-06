<script>
export default {
  name: "ScorecardForm",
  emits: ["add-score"],
  data() {
    return {
      newScore: {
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
  methods: {
    submit() {
      const s = this.newScore;
      if (!s.course || !s.total || !s.par) return;

      this.$emit("add-score", {
        course: s.course.trim(),
        holes: Number(s.holes),
        total: Number(s.total),
        par: Number(s.par),
        rating: s.rating !== null && s.rating !== "" ? Number(s.rating) : null,
        slope: s.slope !== null && s.slope !== "" ? Number(s.slope) : null,
        date: s.date || null,
      });

      this.newScore = {
        course: "",
        holes: 18,
        total: null,
        par: null,
        rating: null,
        slope: null,
        date: "",
      };
    },
  },
};
</script>

<template>
  <form class="p-3" @submit.prevent="submit">

    <div class="input-group mb-3">
      <label class="input-group-text fw-semibold" for="scCourse">Course</label>
      <input
        id="scCourse"
        class="form-control"
        placeholder="Course name..."
        aria-label="Course name"
        v-model="newScore.course"
        required
      />
    </div>

    <div class="input-group mb-3">
      <label class="input-group-text fw-semibold" for="scHoles">Holes</label>
      <select id="scHoles" class="form-select" v-model.number="newScore.holes" required>
        <option :value="9">9</option>
        <option :value="18" selected>18</option>
      </select>
    </div>

    <div class="input-group mb-3">
      <label class="input-group-text fw-semibold" for="scTotal">Total Score</label>
      <input
        id="scTotal"
        class="form-control"
        type="number"
        min="1"
        placeholder="Total strokes..."
        aria-label="Total strokes"
        v-model.number="newScore.total"
        required
      />
    </div>

    <div class="input-group mb-3">
      <label class="input-group-text fw-semibold" for="scPar">Par</label>
      <input
        id="scPar"
        class="form-control"
        type="number"
        min="1"
        placeholder="Course par..."
        aria-label="Course par"
        v-model.number="newScore.par"
        required
      />
    </div>

    <div class="input-group mb-3">
      <label class="input-group-text fw-semibold" for="scRating">Course Rating</label>
      <input
        id="scRating"
        class="form-control"
        type="number"
        step="0.1"
        min="1"
        placeholder="Course rating (optional)..."
        aria-label="Course rating"
        v-model="newScore.rating"
      />
    </div>

    <div class="input-group mb-3">
      <label class="input-group-text fw-semibold" for="scSlope">Course Slope</label>
      <input
        id="scSlope"
        class="form-control"
        type="number"
        min="55"
        max="155"
        placeholder="Slope (optional)..."
        aria-label="Course slope"
        v-model="newScore.slope"
      />
    </div>

    <div class="input-group mb-3">
      <label class="input-group-text fw-semibold" for="scDate">Date</label>
      <input
        id="scDate"
        class="form-control"
        type="date"
        aria-label="Round date"
        v-model="newScore.date"
      />
    </div>

    <button type="submit" class="btn my-btn fw-semibold">Add Round</button>
  </form>
</template>


