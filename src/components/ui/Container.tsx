import clsx from "clsx";

/** The one place that controls page width and side gutters. */
export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={clsx("mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10", className)} {...props} />;
}
