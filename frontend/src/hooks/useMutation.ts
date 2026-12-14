import { toast } from "sonner";
import { errMsg } from "../lib/utils";

export async function run<T>(
  request: Promise<T>,
  successMessage?: string,
): Promise<T | undefined> {
  try {
    const result = await request;
    if (successMessage) toast.success(successMessage);
    return result;
  } catch (error) {
    toast.error(errMsg(error));
    return undefined;
  }
}
