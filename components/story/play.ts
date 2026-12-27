import { track } from "@/lib/umami";

/** Reports that someone used a toy. */
export const play = (toy: string) => track("toy", { toy });
