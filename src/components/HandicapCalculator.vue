<script>
import InstructionsModal from "@/components/InstructionsModal.vue";

export default {
  name: "HandicapCalculator",
  components: { InstructionsModal },
  props: {
    scores: { type: Array, required: true },
  },
  data() {
    return {
      showInstructionsModal: false,
    };
  },
  computed: {
    currentHandicap() { //used ChatGPT to help with the math to calculate a handicap
      const valid = (this.scores || []).filter(
        (s) =>
          s.holes === 18 &&
          s.rating != null &&
          s.slope != null &&
          s.slope !== 0
      );

      if (valid.length < 8) return null;

      const diffs = valid.map((s) => ((s.total - s.rating) * 113) / s.slope);

      diffs.sort((a, b) => a - b);
      const toUse = diffs.slice(0, 8);
      const avg = toUse.reduce((sum, d) => sum + d, 0) / toUse.length;

      return Math.round(avg * 10) / 10;
    },
    currentHandicapDisplay() {
      return this.currentHandicap === null
        ? "N.A."
        : this.currentHandicap.toFixed(1);
    },
  },
};
</script>

<template>
  <div class="card p-3 mb-3">
    <h5 class="fw-bold wallpoet-regular text-center">Handicap</h5>

    <div class="input-group mt-3">
      <label class="input-group-text fw-semibold" for="currentHandicap">
        Current Handicap
      </label>
      <input
        id="currentHandicap"
        class="form-control"
        :value="currentHandicapDisplay"
        readonly
      />
    </div>

    <!--Instructions Link-->
    <div class="text-end mt-2">
      <button
        type="button"
        class="btn btn-link instructions-link p-0 fw-bold"
        @click="showInstructionsModal = true"
      >
        Instructions
      </button>
    </div>

    <!--Handicap Instructions Modal-->
    <instructions-modal
      :show="showInstructionsModal"
      title="Handicap Calculator Instructions"
      :items="[
        'This will calculate your current handicap.',
        'Must have at least 8 scorecards saved with 18 holes, course rating, and slope to calculate handicap.',
        'Scorecards must contain par, course rating, and course slope to be included in the calculation.',
        'Only 18-hole rounds are used when calculating your handicap.',
        'Until there are at least 8 valid 18-hole rounds, the display will show “N.A.”.'
      ]"
      @close="showInstructionsModal = false"
    />
  </div>
</template>
