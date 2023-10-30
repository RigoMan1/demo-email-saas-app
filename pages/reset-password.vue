<script setup lang="ts">
import { string, object } from 'yup';
import { useSignIn } from 'vue-clerk';

const clerkError = ref<string | null>(null);

const { signIn, setActive } = useSignIn();

const steps = reactive({
  firstFactor: false,
  needsNewPassword: false,
  complete: false,
});

const emailSchema = object({
  email: string().required().email(),
});

const create = async (email: string) => {
  try {
    const result = await signIn.value?.create({
      strategy: 'reset_password_email_code',
      identifier: email,
    });

    if (result?.status === 'needs_first_factor') {
      steps.firstFactor = true;
    }
  } catch (error: any) {
    clerkError.value = error.errors[0].longMessage;
  }
};

const codeSchema = object({
  code: string().min(6),
});

const verify = async (code: string) => {
  try {
    const result = await signIn.value?.attemptFirstFactor({
      strategy: 'reset_password_email_code',
      code,
    });

    if (result?.status === 'needs_new_password') {
      steps.firstFactor = false;
      steps.needsNewPassword = true;
    }
  } catch (error: any) {
    clerkError.value = error.errors[0].longMessage;
  }
};

const pwSchema = object({
  password: string().required().min(6),
});

const loading = ref(false);
const reset = async (password: string) => {
  try {
    const result = await signIn.value?.resetPassword({
      password,
      signOutOfOtherSessions: true,
    });
    loading.value = true;

    if (result?.status === 'complete') {
      await setActive.value!({ session: result.createdSessionId });
      steps.needsNewPassword = false;
      steps.complete = true;
      loading.value = false;
    }
  } catch (error: any) {
    clerkError.value = error.errors[0].longMessage;
  }
};
</script>

<template>
  <div>
    <div class="gradient-bg h-[700px]">
      <VBanner
        v-if="clerkError"
        color="error"
        :text="clerkError"
      />

      <div class="p-8">
        <AppLogo light />
      </div>

      <div
        class="mx-auto mt-64 bg-white px-8 py-14 sm:max-w-[550px] sm:rounded-xl sm:p-14 sm:shadow-lg"
      >
        <template
          v-if="
            !steps.complete && !steps.needsNewPassword && !steps.firstFactor
          "
        >
          <v-heading-1>Reset Password</v-heading-1>

          <v-text class="mt-2">
            Enter your email address and we’ll send you a link to reset your
            password.
          </v-text>

          <VeeForm
            v-slot="{ values, handleSubmit }"
            :validation-schema="emailSchema"
          >
            <VeeTextField
              class="mt-8"
              name="email"
              label="Email you used to sign up"
              placeholder="Enter your email"
              autocomplete="email"
            />

            <v-button
              block
              color="listcleanser"
              @click.prevent="handleSubmit(() => create(values.email))"
            >
              Send password reset
            </v-button>
          </VeeForm>
        </template>

        <template v-else-if="steps.firstFactor">
          <v-heading-1>Reset Password</v-heading-1>

          <v-text class="mt-2">
            Enter the code we sent to your email address.
          </v-text>

          <VeeForm
            v-slot="{ values, handleSubmit }"
            :validation-schema="codeSchema"
          >
            <VeeOtpField
              name="code"
              class="my-6"
            />

            <v-button
              color="listcleanser"
              block
              @click.prevent="handleSubmit(() => verify(values.code))"
            >
              Reset password
            </v-button>
          </VeeForm>

          <!-- <div class="text-center">
            <v-button
              variant="text"
              size="sm"
              color="listcleanser"
              class="mt-8"
              @click.prevent="create"
            >
              send new code
            </v-button>
          </div> -->
        </template>

        <template v-else-if="steps.needsNewPassword">
          <v-heading-1>Reset Password</v-heading-1>

          <v-text class="mt-2">Enter your new password.</v-text>

          <VeeForm
            v-slot="{ values, handleSubmit }"
            :validation-schema="pwSchema"
            class="text-center"
          >
            <!-- @submit="reset" -->
            <VeeTextField
              class="mt-8"
              name="password"
              label="Create a new password"
              placeholder="Enter your new password"
              autocomplete="new-password"
              type="password"
            />

            <v-button
              :loading="loading"
              color="listcleanser"
              block
              @click.prevent="handleSubmit(() => reset(values.password))"
            >
              Reset password
            </v-button>
          </VeeForm>
        </template>
        <template v-else-if="steps.complete">
          <v-heading-1>Reset Password</v-heading-1>

          <v-text class="mt-2">
            Your password has been reset. Continue to dashboard.
          </v-text>

          <nuxt-link
            to="/"
            class="mt-8 block text-center font-semibold text-[#369350]"
          >
            Continue
          </nuxt-link>
        </template>
      </div>

      <div class="mx-auto mt-8 flex w-[200px] justify-around">
        <nuxt-link
          to="sign-up"
          class="font-semibold text-[#369350]"
        >
          Sign in
        </nuxt-link>
        <v-divider
          class="border-[#D0D5DD]"
          thickness="2"
          vertical
        />
        <nuxt-link
          to="sign-up"
          class="font-semibold text-[#369350]"
        >
          Sign up
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<style>
.gradient-bg {
  background: #102730;
  background-image: radial-gradient(
      ellipse at 100% 20%,
      rgba(82, 245, 151, 0.25) -20%,
      rgba(82, 245, 151, 0) 60%
    ),
    radial-gradient(
      ellipse at 100% 75%,
      rgba(88, 204, 248, 0.3) -20%,
      rgba(88, 204, 248, 0) 60%
    );
}
</style>
