export interface FieldConfig {
  label: string;
  name: string;
  type: string;
  value: string;
  options?: { key: string; value: any }[];
  validations?: any[];
}