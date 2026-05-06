<script>
const CLUB_LABELS = {
  D: "Driver", "3W": "3 Wood", "5W": "5 Wood", "7W": "7 Wood",
  "2H": "2 Hybrid", "3H": "3 Hybrid", "4H": "4 Hybrid", "5H": "5 Hybrid",
  "2I": "2 Iron", "3I": "3 Iron", "4I": "4 Iron", "5I": "5 Iron",
  "6I": "6 Iron", "7I": "7 Iron", "8I": "8 Iron", "9I": "9 Iron",
  PW: "Pitching Wedge", GW: "Gap Wedge", AW: "Approach Wedge",
  SW: "Sand Wedge", LW: "Lob Wedge", XLW: "X-Lob Wedge"
};
const CONFIDENCE = {
  1: "1 - No Confidence in Club",
  2: "2 - Little Confidence in Club",
  3: "3 - Fair Confidence in Club",
  4: "4 - High Confidence in Club",
  5: "5 - Extreme Confidence in Club"
};

export default {
  name: "DistancesForm",
  data() {
    return {
      newClub: { name: "", yardage: "", confidence: "" }
    };
  },
  methods: {
    submit() {
      const n = this.newClub;
      if (!n.name || !n.yardage || !n.confidence) return;
      this.$emit("add-club", {
        name: CLUB_LABELS[n.name] || n.name,
        yardage: `${n.yardage} yds`,
        confidence: CONFIDENCE[n.confidence] || n.confidence
      });
      this.newClub = { name: "", yardage: "", confidence: "" };
    }
  }
};
</script>

<template>
  <form class="p-3" @submit.prevent="submit">
    <div class="input-group mb-3">
      <label class="input-group-text fw-semibold" for="clubSelect">Golf Club</label>
      <select id="clubSelect" class="form-select" v-model="newClub.name" required>
        <option value="" disabled selected>Select a club...</option>
        <option value="D">Driver</option>
        <option value="3W">3 Wood</option>
        <option value="5W">5 Wood</option>
        <option value="7W">7 Wood</option>
        <option value="2H">2 Hybrid</option>
        <option value="3H">3 Hybrid</option>
        <option value="4H">4 Hybrid</option>
        <option value="5H">5 Hybrid</option>
        <option value="2I">2 Iron</option>
        <option value="3I">3 Iron</option>
        <option value="4I">4 Iron</option>
        <option value="5I">5 Iron</option>
        <option value="6I">6 Iron</option>
        <option value="7I">7 Iron</option>
        <option value="8I">8 Iron</option>
        <option value="9I">9 Iron</option>
        <option value="PW">Pitching Wedge</option>
        <option value="GW">Gap Wedge</option>
        <option value="AW">Approach Wedge</option>
        <option value="SW">Sand Wedge</option>
        <option value="LW">Lob Wedge</option>
        <option value="XLW">X-Lob Wedge</option>
      </select>
    </div>

    <div class="input-group mb-3">
      <label class="input-group-text fw-semibold" for="averageClubYardage">Yardage</label>
      <input class="form-control" placeholder="Average club yardage..."
             aria-label="Average club yardage" v-model="newClub.yardage" required />
    </div>

    <div class="input-group mb-3">
      <label class="input-group-text fw-semibold" for="confidenceSelect">Confidence</label>
      <select id="confidenceSelect" class="form-select" v-model="newClub.confidence" required>
        <option value="" disabled selected>Choose...</option>
        <option value="1">1 - No Confidence in Club</option>
        <option value="2">2 - Little Confidence in Club</option>
        <option value="3">3 - Fair Confidence in Club</option>
        <option value="4">4 - High Confidence in Club</option>
        <option value="5">5 - Extreme Confidence in Club</option>
      </select>
    </div>

    <button type="submit" class="btn my-btn fw-semibold">Add Club</button>
  </form>
</template>
