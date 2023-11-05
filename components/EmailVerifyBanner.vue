<script setup lang="ts">
import { string } from 'yup';
import { useUser } from 'vue-clerk';

// dialogs
const dialogs = ref({
  code: false,
  success: false,
  error: false,
  loading: false,
});

const closeAllDialogs = () => {
  dialogs.value = {
    code: false,
    success: false,
    error: false,
    loading: false,
  };
};

const dialogOverlay = ref(false);

function openDialog(dialog: keyof typeof dialogs.value) {
  dialogOverlay.value = true;
  closeAllDialogs();
  dialogs.value[dialog] = true;
}

function closeDialog(dialog: keyof typeof dialogs.value) {
  dialogOverlay.value = false;
  dialogs.value[dialog] = false;
}

// verification
const { user } = useUser();

const verificationStatus = computed(() => {
  return user.value?.emailAddresses[0].verification.status;
});

const emailSent = ref(false);
const isResending = ref(false);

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

async function sendVerificationCode() {
  if (verificationStatus.value === 'verified') return;

  isResending.value = true;

  const result = await user.value?.emailAddresses[0].prepareVerification({
    strategy: 'email_code',
  });

  isResending.value = false;
  return result;
}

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

function tryAgain() {
  openDialog('code');
}

// reset form when dialog is closed
watch(
  () => dialogs.value.code,
  (value) => {
    if (!value) {
      clerkError.value = '';
      resetField('code');
    }
  }
);

// timer
const countdown = computed(() => {
  const seconds = String(timer.seconds.value).padStart(2, '0');
  const minutes = timer.minutes.value;

  return minutes ? `${minutes}:${seconds}` : seconds;
});
</script>

<template>
  <div>
    <DialogCard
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
    </DialogCard>

    <DialogCard
      v-model="dialogs.loading"
      loading
      title="Verifying your email..."
      text="Your free credits are on the way!"
    />

    <DialogCard
      v-model="dialogs.success"
      icon="i-heroicons-check-circle"
      title="Success! Your email was verified."
      text="Click below to claim your free credits."
      primary-action-text="Add 500 Free Credits"
      @click:primary-action="closeDialog('success')"
    />

    <DialogCard
      v-model="dialogs.error"
      icon-color="error"
      icon="i-heroicons-exclamation-circle"
      title="There was an error verifying your email."
      text="Please try again or contact support for help."
      secondary-action-text="Cancel"
      primary-action-text="Try Again"
      @click:secondary-action="closeDialog('error')"
      @click:primary-action="tryAgain"
    >
      <span class="underline">support@listcleanser.com</span>
    </DialogCard>

    <VExpandTransition>
      <VBanner
        v-if="verificationStatus !== 'verified'"
        class="bg-primary-600 text-white"
      >
        <template #actions>
          <v-button
            color="white"
            text="Verify"
            variant="tonal"
            @click="openDialog('code')"
          />
        </template>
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
              class="mr-4"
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
                class="mt-1"
              >
                <span>Don’t see the email?</span>
                <v-button
                  variant="link"
                  unstyled
                  class="rounded px-1 underline transition-opacity hover:opacity-80"
                  @click="handleResendEmail"
                >
                  Click here
                </v-button>
                <span>to re-send.</span>
              </v-text>
              <v-text
                v-if="resendCount > MAX_RESEND_COUNT"
                variant="body-2"
                class="mt-1"
              >
                Don’t see the email?
                <v-button
                  variant="link"
                  unstyled
                  class="rounded underline transition-opacity hover:opacity-80"
                >
                  Contact support
                </v-button>
              </v-text>
            </div>
          </template>
        </div>
      </VBanner>
    </VExpandTransition>
  </div>
</template>
