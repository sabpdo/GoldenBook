<script setup lang="ts">
import LoginForm from "@/components/Login/LoginForm.vue";
import RegisterForm from "@/components/Login/RegisterForm.vue";
</script>

<template>
  <section class="login">
    <section class="page-section">
      <h1>Golden Book</h1>
      <p class="intro">
        Golden Book helps older adults stay connected through community,
        messaging, and habit tracking in a safer, simpler social space.
      </p>
      <h2>Please login or register!</h2>
      <main class="row">
        <LoginForm />
        <RegisterForm />
      </main>
    </section>
  </section>
</template>

<style scoped>
.login {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-height: 300px;
  margin-bottom: 55vh;
}

.page-section {
  padding: 8%;
  text-align: center;
}

.intro {
  max-width: 34rem;
  margin: 0.5rem auto 1rem;
  line-height: 1.5;
}

.row {
  text-align: left;
}
</style>
