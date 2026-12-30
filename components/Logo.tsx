import Image from "next/image";
import type { Work } from "@/content/work";

/** The name of a case with its logo: a symbol goes above the name, a wordmark takes its place. In one color on the home page, in the brand's color on the case page. */
export default function Logo({ work, color = false }: { work: Work; color?: boolean }) {
  const { logo, name, id } = work;
  if (!logo) return name;
  return (
    <>
      <Image className={logo.word ? "logo logo--word" : "logo"} src={`/logos/${id}${color ? "" : "-ink"}.${logo.png ? "png" : "svg"}`} alt={logo.word ? name : ""} width={logo.size[0]} height={logo.size[1]} style={logo.word ? { height: `${logo.word}em` } : undefined} unoptimized />
      {!logo.word && name}
    </>
  );
}
