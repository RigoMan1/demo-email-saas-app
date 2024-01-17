<script setup lang="ts">
import { string, object } from 'yup';
import { useSignIn } from 'vue-clerk';

definePageMeta({ layout: 'auth' });

useSeoMeta({ title: 'Reset Password - ListCleanser' });

const clerkError = computed(() => {
  return createError.value || verifyError.value || resetError.value;
});

const loading = computed(() => {
  return createLoading.value || verifyLoading.value || resetLoading.value;
});

const { signIn, setActive } = useSignIn();

const { openDialog, dialogs } = useDialogManager({
  firstFactor: false,
  needsNewPassword: false,
  complete: false,
});

const emailSchema = object({
  email: string().required().email(),
});

const {
  execute: create,
  error: createError,
  pending: createLoading,
} = useAsyncClerk(async (email: string) => {
  const result = await signIn.value?.create({
    strategy: 'reset_password_email_code',
    identifier: email,
  });

  if (result?.status === 'needs_first_factor') {
    openDialog('firstFactor');
  }
});

const codeSchema = object({
  code: string().min(6),
});

const {
  execute: verify,
  error: verifyError,
  pending: verifyLoading,
} = useAsyncClerk(async (code: string) => {
  const result = await signIn.value?.attemptFirstFactor({
    strategy: 'reset_password_email_code',
    code,
  });

  if (result?.status === 'needs_new_password') {
    openDialog('needsNewPassword');
  }
});

const pwSchema = object({
  password: string().required().min(6),
});

const {
  execute: reset,
  error: resetError,
  pending: resetLoading,
} = useAsyncClerk(async (password: string) => {
  const result = await signIn.value?.resetPassword({
    password,
    signOutOfOtherSessions: true,
  });

  if (result?.status === 'complete') {
    await setActive.value!({ session: result.createdSessionId });
    openDialog('complete');
  }
});
</script>

<template>
  <div class="rp-gradient-bg flex h-full flex-col items-center justify-center">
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
      <AppLogo
        light
        size="lg"
      />
    </div>

    <div class="flex h-full w-full flex-col items-center justify-center pb-16">
      <div
        class="mx-auto w-full bg-white px-8 py-14 sm:max-w-[30rem] sm:rounded-xl sm:p-12 sm:shadow-lg"
      >
        <template
          v-if="
            !dialogs.complete &&
            !dialogs.needsNewPassword &&
            !dialogs.firstFactor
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
              class="mt-6"
              block
              color="listcleanser"
              text="Send password reset"
              :loading="loading"
              @click.prevent="handleSubmit(() => create(values.email))"
            />
          </VeeForm>
        </template>

        <template v-else-if="dialogs.firstFactor">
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

        <template v-else-if="dialogs.needsNewPassword">
          <v-heading-1>Reset Password</v-heading-1>

          <v-text class="mt-2">Enter your new password.</v-text>

          <VeeForm
            v-slot="{ values, handleSubmit }"
            :validation-schema="pwSchema"
            class="text-center"
          >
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
        <template v-else-if="dialogs.complete">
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
.rp-gradient-bg {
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
