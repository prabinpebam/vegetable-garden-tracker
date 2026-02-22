/// <reference types="vite/client" />

interface ElectronAPI {
  invoke(channel: string, ...args: unknown[]): Promise<unknown>;
  onMaximizeChange?(callback: (isMaximized: boolean) => void): void;
}

interface Window {
  electronAPI: ElectronAPI;
}
