import { defineStore } from 'pinia';
import { reactive } from 'vue';
import type { Color } from '~/modules/sui/runtime/composables/color';
import { useClerkProvide } from 'vue-clerk';

export type ExportType =
  | 'everything'
  | 'maximum-reach'
  | 'maximum-deliverability'
  | 'only-bad-emails';

export type IncludesType = EmailStatus | EmailAttribute;

export type EmailStatus = (typeof emailStatusValues)[number];
export type EmailReason = (typeof emailReasonValues)[number];
export type EmailAttribute = (typeof emailAttributeValues)[number];

export interface ExportTypeInfo {
  label: string;
  description: string;
  includes: IncludesType[];
}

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

export const emailStatusValues = [
  'deliverable',
  'undeliverable',
  'risky',
  'unknown',
] as const;

export const emailReasonValues = [
  'accepted_email',
  'accepted_domain',
  'rejected_email',
  'rejected_domain',
  'low_quality',
] as const;

export const emailAttributeValues = [
  'free',
  'role',
  'disposable',
  'accept_all',
] as const;

export const emailStatusColors: Record<EmailStatus, Color> = {
  deliverable: 'success',
  unknown: 'light',
  risky: 'warn',
  undeliverable: 'error',
};

export const exportTypesMap: Record<ExportType, ExportTypeInfo> = {
  'maximum-deliverability': {
    label: 'Maximum Deliverability',
    description: 'Includes only deliverable emails',
    includes: ['deliverable', 'free'],
  },
  'maximum-reach': {
    label: 'Maximum Reach',
    description: 'Most popular choice for email marketing',
    includes: ['deliverable', 'risky', 'unknown', 'free', 'role', 'accept_all'],
  },
  'only-bad-emails': {
    label: 'Only Bad Emails',
    description: 'Includes only undeliverable emails',
    includes: ['undeliverable', 'free', 'role', 'accept_all', 'disposable'],
  },

  everything: {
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

// TODO: use a third party library for this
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

interface State {
  uploadedLists: EmailListData[];
  filesToUpload: File[];
}

export const useBulkEmailStore = defineStore('bulkEmail', () => {
  const state = reactive<State>({
    uploadedLists: [],
    filesToUpload: [],
  });

  async function fetchListData() {
    const { data } = await useFetch<EmailListData[]>('/api/emailLists');
    if (data.value) {
      state.uploadedLists = data.value;
    }
  }

  const { isClerkLoaded } = useClerkProvide();
  watch(
    () => isClerkLoaded.value,
    (isLoaded) => isLoaded && fetchListData()
  );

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
