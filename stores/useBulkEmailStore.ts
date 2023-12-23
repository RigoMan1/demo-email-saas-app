import { defineStore } from 'pinia';
import { reactive } from 'vue';
import type { Color } from '~/modules/sui/runtime/composables/color';

export type ExportType =
  | 'everything'
  | 'maximum-reach'
  | 'maximum-deliverability'
  | 'only-bad-emails';

export type IncludesType = EmailStatus | EmailAttribute;
export interface ExportTypeInfo {
  icon: string;
  label: string;
  description: string;
  includes: IncludesType[];
}

export const exportTypesMap: Record<ExportType, ExportTypeInfo> = {
  'maximum-deliverability': {
    icon: 'i-heroicons-solid-shield-check',
    label: 'Maximum Deliverability',
    description: 'Includes only deliverable emails',
    includes: ['deliverable', 'free'],
  },
  'only-bad-emails': {
    icon: 'i-heroicons-solid-hand-thumb-down',
    label: 'Only Bad Emails',
    description: 'Includes only undeliverable emails',
    includes: ['undeliverable', 'free', 'role', 'accept_all', 'disposable'],
  },
  'maximum-reach': {
    icon: 'i-heroicons-solid-paper-airplane',
    label: 'Maximum Reach',
    description: 'Most popular choice for email marketing',
    includes: ['deliverable', 'risky', 'unknown', 'free', 'role', 'accept_all'],
  },
  everything: {
    icon: 'i-heroicons-solid-table-cells',
    label: 'Everything',
    description:
      'Includes all emails so you can do your own filtering & analysis',
    includes: [
      'deliverable',
      'risky',
      'unknown',
      'undeliverable',
      'free',
      'role',
      'accept_all',
      'disposable',
    ],
  },
};

export function isEmailStatus(val: IncludesType): val is EmailStatus {
  return emailStatusValues.includes(val as EmailStatus);
}

export function isEmailAttribute(val: IncludesType): val is EmailAttribute {
  return emailAttributeValues.includes(val as EmailAttribute);
}

const sampleData = [
  {
    email: 'brooke20@brown.info',
    reason: 'accepted_email',
    score: 41,
    status: 'undeliverable',
    domain: 'brown.info',
    smtp_provider: 'Yoder-Howard',
    mx_record: 'mx.brown.info',
    free: true,
    role: true,
    disposable: true,
    accept_all: false,
  },
  {
    email: 'wongkaylee@yahoo.com',
    reason: 'accepted_domain',
    score: 74,
    status: 'unknown',
    domain: 'yahoo.com',
    smtp_provider: 'Bauer-Walker',
    mx_record: 'mx.yahoo.com',
    free: true,
    role: false,
    disposable: true,
    accept_all: true,
  },
  {
    email: 'jamesburns@hotmail.com',
    reason: 'rejected_domain',
    score: 43,
    status: 'risky',
    domain: 'hotmail.com',
    smtp_provider: 'Cook and Sons',
    mx_record: 'mx.hotmail.com',
    free: true,
    role: false,
    disposable: false,
    accept_all: false,
  },
  {
    email: 'ray33@hotmail.com',
    reason: 'rejected_domain',
    score: 34,
    status: 'deliverable',
    domain: 'hotmail.com',
    smtp_provider: 'Powers-Murray',
    mx_record: 'mx.hotmail.com',
    free: false,
    role: true,
    disposable: true,
    accept_all: true,
  },
  {
    email: 'harrisadam@gmail.com',
    reason: 'accepted_email',
    score: 36,
    status: 'undeliverable',
    domain: 'gmail.com',
    smtp_provider: 'Robinson, Cooper and Nelson',
    mx_record: 'mx.gmail.com',
    free: true,
    role: false,
    disposable: true,
    accept_all: false,
  },
  {
    email: 'sjackson@gmail.com',
    reason: 'rejected_domain',
    score: 61,
    status: 'deliverable',
    domain: 'gmail.com',
    smtp_provider: 'Cox-Johns',
    mx_record: 'mx.gmail.com',
    free: false,
    role: false,
    disposable: false,
    accept_all: true,
  },
  {
    email: 'xsloan@gmail.com',
    reason: 'low_quality',
    score: 57,
    status: 'undeliverable',
    domain: 'gmail.com',
    smtp_provider: 'Kirby-Thompson',
    mx_record: 'mx.gmail.com',
    free: true,
    role: false,
    disposable: false,
    accept_all: true,
  },
  {
    email: 'jeffreydavis@barnett.com',
    reason: 'low_quality',
    score: 28,
    status: 'deliverable',
    domain: 'barnett.com',
    smtp_provider: 'Bailey and Sons',
    mx_record: 'mx.barnett.com',
    free: false,
    role: true,
    disposable: true,
    accept_all: true,
  },
  {
    email: 'cglenn@gmail.com',
    reason: 'rejected_email',
    score: 23,
    status: 'risky',
    domain: 'gmail.com',
    smtp_provider: 'Sanchez Group',
    mx_record: 'mx.gmail.com',
    free: false,
    role: true,
    disposable: false,
    accept_all: false,
  },
  {
    email: 'torrestammy@gmail.com',
    reason: 'low_quality',
    score: 4,
    status: 'risky',
    domain: 'gmail.com',
    smtp_provider: 'Lewis, Wood and Williams',
    mx_record: 'mx.gmail.com',
    free: true,
    role: true,
    disposable: false,
    accept_all: true,
  },
  {
    email: 'medinarachel@williams.com',
    reason: 'accepted_domain',
    score: 64,
    status: 'undeliverable',
    domain: 'williams.com',
    smtp_provider: 'Guzman PLC',
    mx_record: 'mx.williams.com',
    free: true,
    role: false,
    disposable: true,
    accept_all: true,
  },
  {
    email: 'johnsonmichael@hall.com',
    reason: 'accepted_email',
    score: 26,
    status: 'risky',
    domain: 'hall.com',
    smtp_provider: 'Miller LLC',
    mx_record: 'mx.hall.com',
    free: false,
    role: true,
    disposable: true,
    accept_all: true,
  },
  {
    email: 'huntermoses@jennings-smith.com',
    reason: 'accepted_email',
    score: 53,
    status: 'deliverable',
    domain: 'jennings-smith.com',
    smtp_provider: 'Johnson LLC',
    mx_record: 'mx.jennings-smith.com',
    free: false,
    role: true,
    disposable: true,
    accept_all: false,
  },
  {
    email: 'burnsroger@hotmail.com',
    reason: 'low_quality',
    score: 76,
    status: 'risky',
    domain: 'hotmail.com',
    smtp_provider: 'Ballard, Shaw and Lowe',
    mx_record: 'mx.hotmail.com',
    free: false,
    role: false,
    disposable: true,
    accept_all: false,
  },
  {
    email: 'davidbailey@hotmail.com',
    reason: 'rejected_domain',
    score: 81,
    status: 'undeliverable',
    domain: 'hotmail.com',
    smtp_provider: 'Hogan, Neal and Rogers',
    mx_record: 'mx.hotmail.com',
    free: true,
    role: false,
    disposable: true,
    accept_all: true,
  },
  {
    email: 'cwoods@thomas.com',
    reason: 'accepted_domain',
    score: 51,
    status: 'unknown',
    domain: 'thomas.com',
    smtp_provider: 'Hanson Inc',
    mx_record: 'mx.thomas.com',
    free: true,
    role: true,
    disposable: true,
    accept_all: true,
  },
] as EmailSchema[];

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

export type EmailStatus = (typeof emailStatusValues)[number];

export const emailReasonValues = [
  'accepted_email',
  'accepted_domain',
  'rejected_email',
  'rejected_domain',
  'low_quality',
] as const;

export type EmailReason = (typeof emailReasonValues)[number];

export const emailAttributeValues = [
  'free',
  'role',
  'disposable',
  'accept_all',
] as const;

export type EmailAttribute = (typeof emailAttributeValues)[number];

export interface EmailSchema {
  email: string;
  reason: EmailReason;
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
  id: number;
  name: string;
  status: 'verified' | 'unverified' | 'processing' | 'uploading';
  data: EmailSchema[];
}

interface State {
  uploadedLists: EmailListData[];
  filesToUpload: File[];
}

export const useBulkEmailStore = defineStore('bulkEmail', () => {
  const state = reactive<State>({
    uploadedLists: [
      {
        id: 4,
        name: 'My email list.csv',
        status: 'verified',
        data: sampleData,
      },
      {
        id: 1,
        name: 'Uploading List',
        status: 'uploading',
        data: [],
      },
      {
        id: 2,
        name: 'Verifying List',
        status: 'processing',
        data: [],
      },
      {
        id: 3,
        name: 'Unverified List',
        status: 'unverified',
        data: [],
      },
    ],
    filesToUpload: [],
  });

  function csvToJson(csv: string): EmailSchema[] {
    const lines: string[] = csv.split('\n');
    const result: EmailSchema[] = [];
    const headers: string[] = lines[0].split(',');

    for (let i = 1; i < lines.length; i++) {
      const obj: EmailSchema = {} as EmailSchema;
      const currentline: string[] = lines[i].split(',');

      for (let j = 0; j < headers.length; j++) {
        // @ts-ignore
        obj[headers[j]] = currentline[j];
      }

      result.push(obj);
    }

    return result;
  }

  function uploadFiles() {
    const reader = new FileReader();

    reader.onload = function (event) {
      const csv = event.target?.result as string;
      const parsedData = csvToJson(csv);

      const id = state.uploadedLists.length + 1;

      const newList = {
        id,
        name: state.filesToUpload[0].name,
        status: 'uploading',
        data: parsedData,
      } as EmailListData;

      state.uploadedLists.unshift(newList);

      setTimeout(() => {
        const list = state.uploadedLists.find((list) => list.id === id);
        if (list) {
          list.status = 'unverified';
        }
      }, 2000);
    };

    reader.readAsText(state.filesToUpload[0]);
  }

  function addFiles(files: File[]) {
    state.filesToUpload.push(...files);
  }

  function verifyEmails(id: number) {
    const list = state.uploadedLists.find((list) => list.id === id);

    if (!list) {
      return;
    }

    list.status = 'processing';

    setTimeout(() => {
      list.status = 'verified';
    }, 2000);
  }

  function clearFilesToUpload() {
    state.filesToUpload = [];
  }

  function removeFilesFromUploadList(index: number) {
    state.filesToUpload.splice(index, 1);
  }

  return {
    state,
    addFiles,
    uploadFiles,
    verifyEmails,
    clearFilesToUpload,
    removeFilesFromUploadList,
  };
});
