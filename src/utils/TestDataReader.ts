import loginTestData from '../test-data/loginTestData.json';

export interface LoginCredential {
  name: string;
  username: string;
  password: string;
  expectedUrl?: string;
  expectedError?: string;
}

export interface LoginUiData {
  maskedPasswordPlaceholder: string;
  maskedPasswordValue: string;
  closeButtonName: string;
  errorMessage: string;
}

interface LoginTestData {
  positive: LoginCredential[];
  negative: LoginCredential[];
  ui: LoginUiData;
  validLogin: LoginCredential;
  invalidLogin: LoginCredential;
}

export class TestDataReader {
  private static readonly data = loginTestData as LoginTestData;

  public static positiveLogins(): LoginCredential[] {
    return this.data.positive;
  }

  public static negativeLogins(): LoginCredential[] {
    return this.data.negative;
  }

  public static uiData(): LoginUiData {
    return this.data.ui;
  }

  public static validLogin(): LoginCredential {
    return this.data.validLogin;
  }

  public static invalidLogin(): LoginCredential {
    return this.data.invalidLogin;
  }
}
