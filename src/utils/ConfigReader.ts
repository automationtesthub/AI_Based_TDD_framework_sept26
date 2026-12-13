import { environment, EnvironmentConfig } from '../config/environment';

export class ConfigReader {
  public static getEnvironment(): EnvironmentConfig {
    return environment;
  }
}
