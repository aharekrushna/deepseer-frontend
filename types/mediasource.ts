export interface MediaSource {
  id: string;
  name: string;
  bias: number;        // -42 to +42
  reliability: number; // 0 to 64
  logo?: string;        // image path
}