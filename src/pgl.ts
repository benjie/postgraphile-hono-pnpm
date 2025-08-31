import preset from "./graphile.config.ts";
import { postgraphile } from "postgraphile";

export const pgl = postgraphile(preset);
