import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Removes @context from a schema object for use within @graph
 * In JSON-LD, when using @graph, child items should not have their own @context
 * as they inherit it from the parent. This function strips the @context property.
 */
export function removeContextFromSchema(schema: any): any {
  if (!schema || typeof schema !== 'object') {
    return schema;
  }
  const { '@context': _removed, ...rest } = schema;
  return rest;
}