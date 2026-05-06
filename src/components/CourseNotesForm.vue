<script>
export default {
  name: "CourseNotesForm",
  data() {
    return {
      newNote: { course: "", notes: "" }
    };
  },
  methods: {
    submit() {
      if (!this.newNote.course || !this.newNote.notes) return;
      this.$emit("add-note", { ...this.newNote });
      this.newNote = { course: "", notes: "" };
    }
  }
};
</script>

<template>
  <form class="p-3 rounded" @submit.prevent="submit">
    <div class="input-group mb-3">
      <span class="input-group-text fw-semibold">Course</span>
      <input class="form-control" v-model="newNote.course" placeholder="Enter course name" />
    </div>

    <div class="input-group mb-3">
      <span class="input-group-text fw-semibold">Notes</span>
      <textarea class="form-control" v-model="newNote.notes" placeholder="Enter course notes"></textarea>
    </div>

    <button type="submit" class="btn btn-primary fw-bold">Add Note</button>
  </form>
</template>
