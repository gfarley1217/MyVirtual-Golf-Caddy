<script>
import { auth } from "@/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { db } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";

export default {
  name: "RegisterModal",
  props: {
    show: { type: Boolean, default: false },
  },
  emits: ["close", "registered", "go-login"],
  data() {
    return {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      errorMessage: "",
      loading: false,
    };
  },
  methods: {
    async handleRegister() {
      this.errorMessage = "";
      if (!this.email || !this.password) {
        this.errorMessage = "Email and password are required.";
        return;
      }
      if (this.password !== this.confirmPassword) {
        this.errorMessage = "Passwords do not match.";
        return;
      }

      this.loading = true;
      try {
        const cred = await createUserWithEmailAndPassword(
          auth,
          this.email,
          this.password
        );
        const uid = cred.user.uid;

        const userDocRef = doc(db, "users", uid);
        await setDoc(userDocRef, {
          firstName: this.firstName,
          lastName: this.lastName,
          email: this.email,
          createdAt: new Date().toISOString(),
        });
        
        this.$emit("registered");
      } catch (err) {
        console.error("Register error:", err);
        if (err.code === "auth/email-already-in-use") {
          this.errorMessage = "That email is already in use.";
        } else {
          this.errorMessage = "Unable to register. Please try again.";
        }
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
            <h5 class="modal-title fw-bold">Register</h5>
            <button type="button" class="btn-close" @click="$emit('close')"></button>
          </div>

          <div class="modal-body bg-light shadow-md p-3">
            <div class="mb-2">
              <label class="form-label fw-semibold">First Name</label>
              <input class="form-control" v-model="firstName" />
            </div>
            <div class="mb-2">
              <label class="form-label fw-semibold">Last Name</label>
              <input class="form-control" v-model="lastName" />
            </div>
            <div class="mb-2">
              <label class="form-label fw-semibold">Email</label>
              <input type="email" class="form-control" v-model="email" />
            </div>
            <div class="mb-2">
              <label class="form-label fw-semibold">Password</label>
              <input type="password" class="form-control" v-model="password" />
            </div>
            <div class="mb-2">
              <label class="form-label fw-semibold">Confirm Password</label>
              <input
                type="password"
                class="form-control"
                v-model="confirmPassword"
              />
            </div>

            <p v-if="errorMessage" class="text-danger small mb-0">
              {{ errorMessage }}
            </p>
          </div>

          <div class="modal-footer bg-secondary p-3 d-flex justify-content-between align-items-center">
            <button type="button" class="btn btn-outline-secondary" @click="$emit('go-login')">
              Already have an account?
            </button>
            <button
              type="button"
              class="btn btn-primary fw-bold"
              :disabled="loading"
              @click="handleRegister"
            >
              {{ loading ? 'Registering...' : 'Register' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
