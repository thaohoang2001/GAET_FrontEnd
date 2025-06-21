import { MessageService } from 'primeng/api';

export class ShowMessage {
  constructor(private service: MessageService) {}

  showToast = {
    success: (summary: string, detail: string) =>
      this.service.add({ severity: 'success', summary, detail }),

    error: (summary: string, detail: string) =>
      this.service.add({ severity: 'error', summary, detail }),

    info: (summary: string, detail: string) =>
      this.service.add({ severity: 'info', summary, detail }),

    warn: (summary: string, detail: string) =>
      this.service.add({ severity: 'warn', summary, detail }),
  };
}
