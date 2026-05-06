<script>
import { auth } from "@/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default {
  name: "LoginModal",
  props: {
    show: { type: Boolean, default: false },
  },
  emits: ["close", "logged-in", "go-register"],
  data() {
    return {
      email: "",
      password: "",
      errorMessage: "",
      loading: false,
    };
  },
  methods: {
    async handleLogin() {
      this.errorMessage = "";
      this.loading = true;
      try {
        await signInWithEmailAndPassword(auth, this.email, this.password);
        this.$emit("logged-in");
      } catch (err) {
        console.error("Login error:", err);
        this.errorMessage = "Invalid email or password.";
      } finally {
        this.loading = false;
      }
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
            <h5 class="modal-title fw-bold">Log In</h5>
            <button type="button" class="btn-close" @click="$emit('close')"></button>
          </div>

          <div class="modal-body bg-light shadow-md p-3">
            <div class="mb-3">
              <label class="form-label fw-semibold">Email</label>
              <input
                type="email"
                class="form-control"
                v-model="email"
                autocomplete="email"
                required
              />
            </div>

            <div class="mb-3">
              <label class="form-label fw-semibold">Password</label>
              <input
                type="password"
                class="form-control"
                v-model="password"
                autocomplete="current-password"
                required
              />
            </div>

            <p v-if="errorMessage" class="text-danger small mb-0">
              {{ errorMessage }}
            </p>
          </div>

          <div class="modal-footer bg-secondary p-3 d-flex justify-content-between align-items-center">
            <button type="button" class="btn btn-outline-secondary" @click="$emit('go-register')">
              Need an account?
            </button>
            <button
              type="button"
              class="btn btn-primary fw-bold"
              :disabled="loading"
              @click="handleLogin"
            >
              {{ loading ? 'Logging in...' : 'Log In' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

