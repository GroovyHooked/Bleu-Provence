import { createContext } from "preact";

export interface SSRPostData {
  Content: any;
  meta: any;
}

export const SSRPostContext = createContext<SSRPostData | null>(null);
