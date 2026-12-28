import type { JobId } from "./experience";
import type { ProductId } from "./products";
import type { Text } from "./types";

/** Dates, stack and store link come from the product or the job, when there is one. */
export type Card = {
  source?: { product: ProductId } | { job: JobId };
  role: Text;
  body: Text;
  /** Overrides, for when the source is not enough. */
  when?: Text;
  tags?: string[];
};

/**
 * One place in a chapter. The first stop is the overview of the whole stage and uses the chapter's name.
 * Stops with `under` are projects inside that stage; `under` says for whom.
 */
export type Stop<Id extends string = string> = {
  id: Id;
  label: Text;
  title?: Text;
  under?: Text;
  line: Text;
  card?: Card;
};
