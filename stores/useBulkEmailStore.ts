import { reactive, readonly } from 'vue';
import type { Color } from '~/modules/sui/runtime/composables/color';


const sampleData = [
  {
    "email": "brooke20@brown.info",
    "reason": "accepted_email",
    "score": 41,
    "status": "undeliverable",
    "domain": "brown.info",
    "smtp_provider": "Yoder-Howard",
    "mx_record": "mx.brown.info",
    "free": true,
    "role": true,
    "disposable": true,
    "accept_all": false
  },
  {
    "email": "wongkaylee@yahoo.com",
    "reason": "accepted_domain",
    "score": 74,
    "status": "unknown",
    "domain": "yahoo.com",
    "smtp_provider": "Bauer-Walker",
    "mx_record": "mx.yahoo.com",
    "free": true,
    "role": false,
    "disposable": true,
    "accept_all": true
  },
  {
    "email": "jamesburns@hotmail.com",
    "reason": "rejected_domain",
    "score": 43,
    "status": "risky",
    "domain": "hotmail.com",
    "smtp_provider": "Cook and Sons",
    "mx_record": "mx.hotmail.com",
    "free": true,
    "role": false,
    "disposable": false,
    "accept_all": false
  },
  {
    "email": "ray33@hotmail.com",
    "reason": "rejected_domain",
    "score": 34,
    "status": "deliverable",
    "domain": "hotmail.com",
    "smtp_provider": "Powers-Murray",
    "mx_record": "mx.hotmail.com",
    "free": false,
    "role": true,
    "disposable": true,
    "accept_all": true
  },
  {
    "email": "harrisadam@gmail.com",
    "reason": "accepted_email",
    "score": 36,
    "status": "undeliverable",
    "domain": "gmail.com",
    "smtp_provider": "Robinson, Cooper and Nelson",
    "mx_record": "mx.gmail.com",
    "free": true,
    "role": false,
    "disposable": true,
    "accept_all": false
  },
  {
    "email": "sjackson@gmail.com",
    "reason": "rejected_domain",
    "score": 61,
    "status": "deliverable",
    "domain": "gmail.com",
    "smtp_provider": "Cox-Johns",
    "mx_record": "mx.gmail.com",
    "free": false,
    "role": false,
    "disposable": false,
    "accept_all": true
  },
  {
    "email": "xsloan@gmail.com",
    "reason": "low_quality",
    "score": 57,
    "status": "undeliverable",
    "domain": "gmail.com",
    "smtp_provider": "Kirby-Thompson",
    "mx_record": "mx.gmail.com",
    "free": true,
    "role": false,
    "disposable": false,
    "accept_all": true
  },
  {
    "email": "jeffreydavis@barnett.com",
    "reason": "low_quality",
    "score": 28,
    "status": "deliverable",
    "domain": "barnett.com",
    "smtp_provider": "Bailey and Sons",
    "mx_record": "mx.barnett.com",
    "free": false,
    "role": true,
    "disposable": true,
    "accept_all": true
  },
  {
    "email": "cglenn@gmail.com",
    "reason": "rejected_email",
    "score": 23,
    "status": "risky",
    "domain": "gmail.com",
    "smtp_provider": "Sanchez Group",
    "mx_record": "mx.gmail.com",
    "free": false,
    "role": true,
    "disposable": false,
    "accept_all": false
  },
  {
    "email": "torrestammy@gmail.com",
    "reason": "low_quality",
    "score": 4,
    "status": "risky",
    "domain": "gmail.com",
    "smtp_provider": "Lewis, Wood and Williams",
    "mx_record": "mx.gmail.com",
    "free": true,
    "role": true,
    "disposable": false,
    "accept_all": true
  },
  {
    "email": "medinarachel@williams.com",
    "reason": "accepted_domain",
    "score": 64,
    "status": "undeliverable",
    "domain": "williams.com",
    "smtp_provider": "Guzman PLC",
    "mx_record": "mx.williams.com",
    "free": true,
    "role": false,
    "disposable": true,
    "accept_all": true
  },
  {
    "email": "johnsonmichael@hall.com",
    "reason": "accepted_email",
    "score": 26,
    "status": "risky",
    "domain": "hall.com",
    "smtp_provider": "Miller LLC",
    "mx_record": "mx.hall.com",
    "free": false,
    "role": true,
    "disposable": true,
    "accept_all": true
  },
  {
    "email": "huntermoses@jennings-smith.com",
    "reason": "accepted_email",
    "score": 53,
    "status": "deliverable",
    "domain": "jennings-smith.com",
    "smtp_provider": "Johnson LLC",
    "mx_record": "mx.jennings-smith.com",
    "free": false,
    "role": true,
    "disposable": true,
    "accept_all": false
  },
  {
    "email": "burnsroger@hotmail.com",
    "reason": "low_quality",
    "score": 76,
    "status": "risky",
    "domain": "hotmail.com",
    "smtp_provider": "Ballard, Shaw and Lowe",
    "mx_record": "mx.hotmail.com",
    "free": false,
    "role": false,
    "disposable": true,
    "accept_all": false
  },
  {
    "email": "davidbailey@hotmail.com",
    "reason": "rejected_domain",
    "score": 81,
    "status": "undeliverable",
    "domain": "hotmail.com",
    "smtp_provider": "Hogan, Neal and Rogers",
    "mx_record": "mx.hotmail.com",
    "free": true,
    "role": false,
    "disposable": true,
    "accept_all": true
  },
  {
    "email": "cwoods@thomas.com",
    "reason": "accepted_domain",
    "score": 51,
    "status": "unknown",
    "domain": "thomas.com",
    "smtp_provider": "Hanson Inc",
    "mx_record": "mx.thomas.com",
    "free": true,
    "role": true,
    "disposable": true,
    "accept_all": true
  }
] as EmailSchema[]

export const emailStatusColors: Record<EmailStatus, Color> = {
  deliverable: 'success',
  unknown: 'light',
  risky: 'warn',
  undeliverable: 'error',
};

export const emailStatusValues = [
  'deliverable',
  'undeliverable',
  'risky',
  'unknown',
] as const;

export type EmailStatus = typeof emailStatusValues[number];

export interface EmailSchema {
  email: string;
  reason:
  | 'accepted_email'
  | 'accepted_domain'
  | 'rejected_email'
  | 'rejected_domain'
  | 'low_quality';
  score: number;
  status: EmailStatus;
  domain: string;
  smtp_provider: string;
  mx_record: string;
  free: boolean;
  role: boolean;
  disposable: boolean;
  accept_all: boolean;
}

export interface EmailListData {
  name: string;
  data: EmailSchema[];
}

interface State {
  uploadedLists: EmailListData[];
  filesToUpload: File[];
}

const state = reactive<State>({
  uploadedLists: [
    {
      name: 'Sample List 1',
      data: sampleData
    }
  ],
  filesToUpload: [],
});

// TODO: Implement this function
function csvToJson(data: any) {
  return [...data];
}

function uploadFiles() {
  const reader = new FileReader();

  reader.onload = function (event) {
    const csv = event.target?.result as string;
    const parsedData = csvToJson(csv);

    state.uploadedLists.push({
      name: state.filesToUpload[0].name,
      data: parsedData,
    });
  };

  reader.readAsText(state.filesToUpload[0]);
}

function addFiles(files: File[]) {
  state.filesToUpload.push(...files);
}

export default function useBulkEmailStore() {
  return {
    state: readonly(state),
    addFiles,
    uploadFiles,
  };
}