<script>
export default {
  name: "CourseNotesTable",
  props: { notes: { type: Array, required: true } },
  emits: ["delete-note", "edit-note"],
  methods: {
    splitLines(t) { return t ? t.split(/\r?\n/) : [""]; },
  }
};
</script>

<template>
  <div class="card p-3">
    <h5 class="fw-bold wallpoet-regular">My Course Notes</h5>
    <div class="table-responsive">
      <table class="table table-bordered table-scroll-height">
        <thead>
          <tr>
            <th style="max-width: 14rem">Course</th>
            <th>Notes</th>
            <th class="text-center text-nowrap" style="width: 1%;">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="notes.length === 0">
            <td colspan="3" class="text-center text-muted">No notes yet.</td>
          </tr>

          <tr v-for="(note, index) in notes" :key="index">
            <td class="fw-semibold text-start">{{ note.course }}</td>
            <td class="text-start">
              <template v-for="(line,i) in splitLines(note.notes)" :key="i">
                {{ line }}<br>
              </template>
            </td>
            <td class="text-end text-nowrap">
              <div class="d-inline-flex justify-content-end align-items-center gap-1">
                <button
                  class="btn btn-secondary btn-sm"
                  title="Edit"
                  @click="$emit('edit-note', index)"
                >
                  <i class="bi bi-pencil"></i>
                </button>
                <button
                  class="btn btn-danger btn-sm opacity-75"
                  title="Delete"
                  @click="$emit('delete-note', index)"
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

