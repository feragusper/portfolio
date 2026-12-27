import type { JobId } from "./experience";
import type { ProductId } from "./products";
import type { Text } from "./types";

/** Dates, stack and store link come from the product or the job. */
export type Card = {
  source: { product: ProductId } | { job: JobId };
  role: Text;
  body: Text;
  /** Overrides, for when the source is not enough. */
  when?: Text;
  tags?: string[];
};

/** One place in a chapter. The first stop has no title: it uses the chapter's name. */
export type Stop<Id extends string = string> = {
  id: Id;
  label: Text;
  title?: Text;
  line: Text;
  card?: Card;
};
