export class Logger {
  public static info(message: string): void {
    console.log(`[INFO] ${new Date().toISOString()} ${message}`);
  }

  public static error(message: string, error?: unknown): void {
    console.error(`[ERROR] ${new Date().toISOString()} ${message}`);
    if (error instanceof Error) {
      console.error(error.stack ?? error.message);
    }
  }
}
