<script setup lang="ts">
import { string } from 'yup';
import { useUser } from 'vue-clerk';

const { dialogs, closeDialog, openDialog, onCloseDialog } = useDialogManager({
  code: false,
  success: false,
  error: false,
  loading: false,
});

onCloseDialog('code', () => {
  clerkError.value = '';
  resetField('code');
});

const { user } = useUser();

const verificationStatus = computed(() => {
  return user.value?.emailAddresses[0].verification.status;
});

const MAX_RESEND_COUNT = 3;
const DELAYS = [60, 180, 600];

const resendCount = ref(0);
const timer = useCountdownTimer(0, false);

function setTimer() {
  const time = new Date();
  const expiryTimestamp = time.setSeconds(
    time.getSeconds() + DELAYS[resendCount.value]
  );
  resendCount.value += 1;
  if (resendCount.value <= MAX_RESEND_COUNT) {
    timer.restart(expiryTimestamp);
  }
}

const isResending = ref(false);
async function sendVerificationCode() {
  if (verificationStatus.value === 'verified') return;

  isResending.value = true;

  const result = await user.value?.emailAddresses[0].prepareVerification({
    strategy: 'email_code',
  });

  isResending.value = false;
  return result;
}

const emailSent = ref(false);
const handleResendEmail = async () => {
  if (resendCount.value > MAX_RESEND_COUNT) return;

  const result = await sendVerificationCode();

  if (result) {
    emailSent.value = true;
    openDialog('code');

    setTimeout(() => {
      emailSent.value = false;
      setTimer();
    }, 5000);
  }
};

const { handleSubmit, resetField } = useForm({
  validationSchema: { code: string().min(6) },
});

const clerkError = ref('');
const handleVerifyEmail = handleSubmit(async ({ code }) => {
  try {
    await user.value?.emailAddresses[0].attemptVerification({
      code,
    });

    if (verificationStatus.value === 'verified') {
      openDialog('success');
    }
  } catch (error: any) {
    clerkError.value = error.errors[0].longMessage;
    openDialog('error');
  }
});

// timer
const countdown = computed(() => {
  const seconds = String(timer.seconds.value).padStart(2, '0');
  const minutes = timer.minutes.value;

  return minutes ? `${minutes}:${seconds}` : seconds;
});
</script>

<template>
  <dialog-alert
    v-model="dialogs.code"
    icon="i-heroicons-lock-closed"
    title="Enter the code we sent to your email."
    secondary-action-text="Cancel"
    primary-action-text="Confirm"
    @click:primary-action="handleVerifyEmail"
    @click:secondary-action="closeDialog('code')"
  >
    <form>
      <VeeOtpField
        :error-messages="clerkError"
        name="code"
        class="my-6"
      />
    </form>

    <v-text variant="body-2">
      <template v-if="isResending">
        <VProgressCircular
          class="mr-1"
          indeterminate
          color="light"
        />
        Re-sending the verification email...
      </template>

      <template v-else-if="emailSent">
        <v-icon
          class="text-primary-600"
          name="i-heroicons-solid-check-circle"
        />
        Sent! Check your inbox.
      </template>

      <template v-else-if="timer.isRunning.value">
        Don’t see the email? You can re-send it in
        <span class="inline-block text-center font-bold">
          {{ countdown }}
        </span>
        seconds.
      </template>

      <template v-else-if="resendCount > MAX_RESEND_COUNT">
        Don’t see the email?
        <v-button
          text="Contact support"
          unstyled
          class="rounded underline transition-opacity hover:opacity-80"
        />
      </template>

      <template v-else>
        Don’t see the email?
        <v-button
          text="Click here"
          unstyled
          class="rounded underline transition-opacity hover:opacity-80"
          @click="handleResendEmail"
        />
        to re-send.
      </template>
    </v-text>
  </dialog-alert>

  <dialog-alert
    v-model="dialogs.loading"
    loading
    title="Verifying your email..."
    text="Your free credits are on the way!"
  />

  <dialog-alert
    v-model="dialogs.success"
    icon="i-heroicons-check-circle"
    title="Success! Your email was verified."
    text="Click below to claim your free credits."
    primary-action-text="Add 500 Free Credits"
    @click:primary-action="closeDialog('success')"
  />

  <dialog-alert
    v-model="dialogs.error"
    icon-color="error"
    icon="i-heroicons-exclamation-circle"
    title="There was an error verifying your email."
    text="Please try again or contact support for help."
    secondary-action-text="Cancel"
    primary-action-text="Try Again"
    @click:secondary-action="closeDialog('error')"
    @click:primary-action="openDialog('code')"
  >
    <span class="underline">support@listcleanser.com</span>
  </dialog-alert>
  <client-only>
    <v-app-bar
      v-if="user && verificationStatus !== 'verified'"
      class="w-full"
      height="76"
    >
      <VBanner class="h-full bg-primary-600 text-white">
        <div class="flex items-center justify-center">
          <template v-if="isResending">
            <VProgressCircular
              class="mr-2"
              indeterminate
            />
            <v-text>Re-sending the verification email...</v-text>
          </template>
          <template v-else-if="emailSent">
            <v-icon
              class="mr-2"
              name="i-heroicons-solid-check-circle"
            />
            <v-text>Sent! Check your inbox.</v-text>
          </template>
          <template v-else>
            <VAvatar
              size="lg"
              color="white"
              variant="tonal"
              class="mr-2 sm:mr-4"
              icon="i-heroicons-exclamation-triangle"
            />

            <div class="text-left">
              <v-text variant="subtitle-1">
                Verify your email to receive 500 free credits.
              </v-text>
              <v-text
                v-if="timer.isRunning.value"
                variant="body-2"
                class="mt-1"
              >
                Don’t see the email? You can re-send it in
                <span class="inline-block text-center font-bold">
                  {{ countdown }}
                </span>
                seconds.
              </v-text>
              <v-text
                v-else-if="
                  !timer.isRunning.value && resendCount <= MAX_RESEND_COUNT
                "
                variant="body-2"
                class="mt-1 hidden sm:block"
              >
                Don’t see the email?
                <v-button
                  text="Click here"
                  unstyled
                  class="rounded underline transition-opacity hover:opacity-80"
                  @click="handleResendEmail"
                />
                to re-send.
              </v-text>
              <v-text
                v-if="resendCount > MAX_RESEND_COUNT"
                variant="body-2"
                class="mt-1"
              >
                Don’t see the email?
                <v-button
                  text="Contact support"
                  unstyled
                  class="rounded underline transition-opacity hover:opacity-80"
                />
              </v-text>
            </div>
          </template>
        </div>
        <v-button
          text="Verify"
          variant="tonal"
          size="sm"
          color="white"
          class="ml-3 sm:ml-6"
          @click="openDialog('code')"
        />
      </VBanner>
    </v-app-bar>
  </client-only>
</template>
