<script setup lang="ts">
import { string, object } from 'yup';
import { useSignIn } from 'vue-clerk';

definePageMeta({ layout: 'auth' });

const clerkError = ref<string | null>(null);

const { signIn, setActive } = useSignIn();

const steps = reactive({
  firstFactor: false,
  needsNewPassword: false,
  complete: false,
});

const loading = ref(false);

const emailSchema = object({
  email: string().required().email(),
});

const create = async (email: string) => {
  loading.value = true;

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

  loading.value = false;
};

const codeSchema = object({
  code: string().min(6),
});

const verify = async (code: string) => {
  loading.value = true;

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

  loading.value = false;
};

const pwSchema = object({
  password: string().required().min(6),
});

const reset = async (password: string) => {
  loading.value = true;

  try {
    const result = await signIn.value?.resetPassword({
      password,
      signOutOfOtherSessions: true,
    });

    if (result?.status === 'complete') {
      await setActive.value!({ session: result.createdSessionId });
      steps.needsNewPassword = false;
      steps.complete = true;
    }
  } catch (error: any) {
    clerkError.value = error.errors[0].longMessage;
  }

  loading.value = false;
};
</script>

<template>
  <div class="gradient-bg flex h-full flex-col items-center justify-center">
    <div class="w-full">
      <VExpandTransition>
        <VBanner
          v-if="clerkError"
          color="error"
          :text="clerkError"
          sticky
          closeable
          @click:close="clerkError = null"
        />
      </VExpandTransition>
    </div>
    <div class="w-full p-8">
      <AppLogo light />
    </div>

    <div class="flex h-full w-full flex-col items-center justify-center pb-16">
      <div
        class="mx-auto bg-white px-8 py-14 sm:max-w-[550px] sm:rounded-xl sm:pb-12 sm:pt-14 sm:shadow-lg"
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
              text="Send password reset"
              :loading="loading"
              @click.prevent="handleSubmit(() => create(values.email))"
            />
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
              text="Reset password"
              :loading="loading"
              @click.prevent="handleSubmit(() => verify(values.code))"
            />
          </VeeForm>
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
              color="listcleanser"
              text="Reset password"
              :loading="loading"
              block
              @click.prevent="handleSubmit(() => reset(values.password))"
            />
          </VeeForm>
        </template>
        <template v-else-if="steps.complete">
          <v-heading-1>Reset Password</v-heading-1>

          <v-text class="mt-2">
            Your password has been reset. Continue to dashboard.
          </v-text>

          <div class="mt-8 text-center">
            <v-button
              class="!text-[#369350]"
              to="/"
              text="Continue"
              variant="link"
            />
          </div>
        </template>
      </div>

      <div class="mx-auto mt-8 flex w-[200px] justify-around">
        <v-button
          to="sign-up"
          text="Sign in"
          variant="link"
          class="!text-gray-200"
        />

        <v-divider
          class="my-2.5 !opacity-40"
          thickness="2"
          vertical
        />
        <v-button
          to="sign-up"
          text="Sign up"
          variant="link"
          class="!text-gray-200"
        />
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
