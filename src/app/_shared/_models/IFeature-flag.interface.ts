export interface IFeatureFlag {
  id: number;
  feature: Feature;
  isEnabled: boolean;
  statusUpdateDate: Date;
}

export enum Feature {
  Login,
  Registration,
  SMSNotifications,
  EmailNotifications,
  SendToEfaa,
  SystemMaintenance
}